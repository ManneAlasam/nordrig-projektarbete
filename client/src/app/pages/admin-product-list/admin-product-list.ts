import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTrash } from '@lucide/angular';
import { httpResource, HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Product } from '../../models/products';

@Component({
  imports: [RouterLink, LucideTrash],
  selector: 'app-admin-product-list',
  styleUrl: './admin-product-list.css',
  templateUrl: './admin-product-list.html',
})
export class AdminProductList {
  private http = inject(HttpClient);

  products = httpResource<Product[]>(() => '/api/products', {
    defaultValue: [],
  });

  async deleteProduct(id: number): Promise<void> {
    await firstValueFrom(this.http.delete(`/api/products/${id}`));
    this.products.reload();
  }
}
