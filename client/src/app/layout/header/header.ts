import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { LucideSearch, LucideHeart, LucideShoppingCart } from '@lucide/angular';

@Component({
  imports: [
    RouterLink,
    NgClass,
    LucideSearch,
    LucideHeart,
    LucideShoppingCart,
  ],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  // Håller koll på om mobilmenyn (sök + nav i en dropdown) är öppen
  readonly isMenuOpen = signal(false);

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }
}
