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

  // De tre spot-komponenterna på startsidan (endast synliga från ≥1024px
  // enligt wireframen). Länkar vidare till sökresultat filtrerat på kategori.
  spots: { image: string; title: string }[] = [
    {
      image: 'https://cdn.inet.se/product/1600x900/5414601_0.png',
      title: 'Datorkomponenter',
    },
    {
      image: 'https://cdn.inet.se/product/1600x900/6103125_3.png',
      title: 'Datortillbehör',
    },
    {
      image: 'https://cdn.inet.se/product/1600x900/5413813_0.png',
      title: 'Nätverk',
    },
  ];

  // Kuraterad urval av SKU:er för startsidans "Populära produkter" - mest
  // komponenter, med några gaming-tillbehör inblandade. Ordningen i listan
  // styr visningsordningen.
  private featuredSkus = [
    'CPU001',
    'GPU002',
    'RAM003',
    'SSD004',
    'MBO007',
    'MUS008',
    'KEY009',
    'HEA010',
  ];

  featuredProducts = computed(() => {
    const bySku = new Map(this.products.value().map((p) => [p.sku, p]));
    return this.featuredSkus
      .map((sku) => bySku.get(sku))
      .filter((p): p is Product => !!p);
  });

  isNew(publishDate: string): boolean {
    const daysSincePublish =
      (Date.now() - new Date(publishDate).getTime()) / (1000 * 60 * 60 * 24);
    return daysSincePublish <= 7;
  }
}
