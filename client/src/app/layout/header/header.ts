import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import {
  LucideSearch,
  LucideHeart,
  LucideShoppingCart,
  LucideX,
} from '@lucide/angular';
import { FormsModule } from '@angular/forms';
import { BasketService } from '../../services/basket';

@Component({
  imports: [
    RouterLink,
    NgClass,
    FormsModule,
    LucideSearch,
    LucideHeart,
    LucideShoppingCart,
    LucideX,
  ],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  // Håller koll på om mobilmenyn (sök + nav i en dropdown) är öppen
  readonly isMenuOpen = signal(false);

  // Håller reda på om sökfälten har text.
  readonly searchValue = signal('');

  private router = inject(Router);

  basketService = inject(BasketService);

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  // Navigering till sökresultatsidan med söktermen som query-param
  // trim() + tom queryParams-check gör att en tom sökkning ger /search
  // utan ?q= istället för /search?q=
  onSearch(term: string): void {
    const trimmed = term.trim();
    this.router.navigate(['/search'], {
      queryParams: trimmed ? { q: trimmed } : {},
    });
    this.isMenuOpen.set(false);
  }

  clearSearch(input: HTMLInputElement): void {
    input.value = '';
    input.focus();
    this.searchValue.set('');
  }
}
