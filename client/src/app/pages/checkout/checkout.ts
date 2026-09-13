import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTrash, LucideCheck } from '@lucide/angular';
import { BasketService } from '../../services/basket';

@Component({
  imports: [RouterLink, LucideTrash, LucideCheck],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  basketService = inject(BasketService);
  quantityOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  onQuantityChange(productId: number, quantity: string): void {
    this.basketService.updateQuantity(productId, Number(quantity));
  }

  removeItem(productId: number): void {
    this.basketService.removeItem(productId);
  }
}
