import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Title } from '@angular/platform-browser';
import { Product } from '../../models/products';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';
import { RouterLink } from '@angular/router';
import { BasketService } from '../../services/basket';

@Component({
  imports: [RouterLink, LucideChevronLeft, LucideChevronRight],
  selector: 'app-product-detail',
  styleUrl: './product-detail.css',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  // Kommer från route products/:slug tack vare withComponentInputBinding
  // i app.config.ts
  slug = input.required<string>();

  private titleService = inject(Title);

  private basketService = inject(BasketService);

  // Hämtar produkten baserat på slugen. Körs om automatiskt om slug() ändras.
  product = httpResource<Product>(() => `/api/products/${this.slug()}`);

  // Alla produkter, används bara för att plocka fram "Liknande produkter"
  allProducts = httpResource<Product[]>(() => '/api/products', {
    defaultValue: [],
  });

  // Slumpade produkter för rätt kategori förutom den som visas just nu
  similarProducts = computed(() => {
    const current = this.product.value();
    if (!current) return [];
    const sameCategory = this.allProducts
      .value()
      .filter((p) => p.id !== current.id && p.category === current.category);
    return [...sameCategory].sort(() => Math.random() - 0.5).slice(0, 5);
  });

  // Index för första synliga kortet i karusellen.
  carouselIndex = signal(0);

  // Visar alltid 3 kort i taget med wrap-around (% length) så man aldrig
  // hamnar utanför listan när man bläddrar
  visibleSimilarProducts = computed(() => {
    const pool = this.similarProducts();
    if (pool.length === 0) return [];
    const start = this.carouselIndex();
    return Array.from(
      { length: Math.min(3, pool.length) },
      (_, i) => pool[(start + i) % pool.length],
    );
  });

  // Pilarna behövs bara om det faktiskt finns fler än 3 att bläddra mellan.
  showCarouselArrows = computed(() => this.similarProducts().length > 3);

  // Visar en tillfällig bekräftelsetext på knappen efter att man lagt
  // till produkten, återgår automatiskt efter 1,5 sekunder
  justAdded = signal(false);

  nextSimilar(): void {
    const length = this.similarProducts().length;
    this.carouselIndex.update((i) => (i + 1) % length);
  }

  previousSimilar(): void {
    const length = this.similarProducts().length;
    this.carouselIndex.update((i) => (i - 1 + length) % length);
  }

  constructor() {
    // Sätter flikens titel till produktnamnet enligt wireframes krav.
    // Körs varje gång product.value() ändras.
    effect(() => {
      const name = this.product.value()?.name;
      this.titleService.setTitle(name ? `${name} | NordRig` : 'NordRig');
    });
  }

  addToBasket(): void {
    const product = this.product.value();
    if (!product) return;
    this.basketService.addItem(product);

    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 1500);
  }
}
