import { Component, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { LucideHeart, LucideArrowRight } from '@lucide/angular';
import { Product } from '../../models/products';

@Component({
  imports: [RouterLink, LucideHeart, LucideArrowRight],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  products = httpResource<Product[]>(() => '/api/products', {
    defaultValue: [],
  });

  // De unika kategorierna som finns bland produkterna, hämtade från databasen.
  // Sortering sker alfabetiskt
  private categories = computed(() => {
    const products = this.products.value();
    const unique = new Set(products.map((p) => p.category));
    return [...unique].sort((a, b) => a.localeCompare(b, 'sv'));
  });

  // De tre spot-komponenterna på startsidan (endast synliga från ≥1024px
  // enligt wireframen). Både vilka kategorier som visas och bilden för
  // respektive kategori kommer nu från riktiga produkter i databasen.
  spots = computed(() => {
    const products = this.products.value();
    return this.categories()
      .slice(0, 3)
      .map((title: string) => {
        const inCategory = products.filter((p) => p.category === title);
        const random =
          inCategory[Math.floor(Math.random() * inCategory.length)];
        return { title, image: random?.image ?? '' };
      });
  });

  // De 8 senast publicerade produkterna. products.value() kommer redan
  // sorterad med senaste publishDate först (se ORDER BY i backend), så
  // vi behöver bara plocka de första 8.
  featuredProducts = computed(() => this.products.value().slice(0, 8));

  heroProduct = computed(() => this.products.value()[0]);

  isNew(publishDate: string): boolean {
    const daysSincePublish =
      (Date.now() - new Date(publishDate).getTime()) / (1000 * 60 * 60 * 24);
    return daysSincePublish <= 7;
  }
}
