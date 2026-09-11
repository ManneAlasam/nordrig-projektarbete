import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideTrash } from '@lucide/angular';
import { BasketService } from '../../services/basket';

@Component({
  imports: [RouterLink, LucideTrash],
  selector: 'app-basket',
  styleUrl: './basket.css',
  templateUrl: './basket.html',
})
export class Basket {
  //Public eftersom templaten behöver läsa
  //basketService.items() direkt
  basketService = inject(BasketService);

  //Antal-dropdownen erbjuder 1-10.
  quantityOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  onQuantityChange(ProductId: number, quantity: string): void {
    this.basketService.updateQuantity(ProductId, Number(quantity));
  }

  removeItem(productId: number): void {
    this.basketService.removeItem(productId);
  }
}
