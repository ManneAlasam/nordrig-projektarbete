import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { LucideHeart, LucideArrowRight } from '@lucide/angular';
import { Product } from '../../models/products';

@Component({
  imports: [RouterLink, NgOptimizedImage, LucideHeart, LucideArrowRight],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  products = httpResource<Product[]>(() => '/api/products', {
    defaultValue: [],
  });

  isNew(publishDate: string): boolean {
    const daysSincePublish =
      (Date.now() - new Date(publishDate).getTime()) / (1000 * 60 * 60 * 24);
    return daysSincePublish <= 24;
  }
}
