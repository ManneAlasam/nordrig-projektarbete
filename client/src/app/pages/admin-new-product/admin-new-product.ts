import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/products';

type NewProduct = Omit<Product, 'id' | 'slug'>;

@Component({
  imports: [FormsModule],
  selector: 'app-admin-new-product',
  styleUrl: './admin-new-product.css',
  templateUrl: './admin-new-product.html',
})
export class AdminNewProduct {
  private router = inject(Router);

  async createProduct(
    form: Omit<NewProduct, 'price'> & { price: string },
  ): Promise<void> {
    const product: NewProduct = { ...form, price: Number(form.price) };

    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });

    this.router.navigate(['/admin/products']);
  }
}
