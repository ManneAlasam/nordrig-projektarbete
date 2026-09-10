import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import {
  LucideSearch,
  LucideHeart,
  LucideShoppingCart,
  LucideMenu,
  LucideX,
} from '@lucide/angular';

@Component({
  imports: [
    RouterLink,
    NgOptimizedImage,
    LucideSearch,
    LucideHeart,
    LucideShoppingCart,
    LucideMenu,
    LucideX,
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
