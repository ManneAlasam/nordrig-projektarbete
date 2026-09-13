import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTrash } from '@lucide/angular';
import { httpResource } from '@angular/common/http';
import { Product } from '../../models/products';

@Component({
  imports: [RouterLink, LucideTrash],
  selector: 'app-admin-product-list',
  styleUrl: './admin-product-list.css',
  templateUrl: './admin-product-list.html',
})
export class AdminProductList {
  products = httpResource<Product[]>(() => '/api/products', {
    defaultValue: [],
  });

  async deleteProduct(id: number): Promise<void> {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    this.products.reload();
  }
}
