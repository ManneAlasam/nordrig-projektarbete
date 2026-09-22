import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/products';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

type NewProduct = Omit<Product, 'id' | 'slug'>;

@Component({
  imports: [FormsModule],
  selector: 'app-admin-new-product',
  styleUrl: './admin-new-product.css',
  templateUrl: './admin-new-product.html',
})
export class AdminNewProduct {
  private router = inject(Router);
  private http = inject(HttpClient);

  errorMessage = signal<string | null>(null);
  submitted = signal(false);

  async onSubmit(
    form: HTMLFormElement,
    values: Omit<NewProduct, 'price'> & { price: string },
  ): Promise<void> {
    this.submitted.set(true);

    if (!form.checkValidity()) {
      return;
    }

    await this.createProduct(values);
  }

  private async createProduct(
    form: Omit<NewProduct, 'price'> & { price: string },
  ): Promise<void> {
    const product: NewProduct = { ...form, price: Number(form.price) };

    try {
      await firstValueFrom(this.http.post('/api/products', product));
      this.router.navigate(['/admin/products']);
    } catch (error) {
      if (error instanceof HttpErrorResponse && error.error?.message) {
        this.errorMessage.set(error.error.message);
      } else {
        this.errorMessage.set('Något gick fel, försök igen.');
      }
    }
  }
}
