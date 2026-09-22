import { computed, effect, Service, signal } from '@angular/core';
import { BasketItem } from '../models/basket';

const STORAGE_KEY = 'nordrig-basket';

@Service()
export class BasketService {
  // Läser en ev. sparad korg från localStorage direkt vid appstart
  // så att korgen finns kvar efter omladdning av sidan.
  private readonly _items = signal<BasketItem[]>(this.readFromStorage());

  // Read only utåt. Komponenter får läsa korgen som en signal
  readonly items = this._items.asReadonly();

  //Total antal varor i korgen.
  readonly totalItems = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0),
  );

  // Totalsumman för hela korgen.
  readonly totalPrice = computed(() =>
    this._items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  );

  constructor() {
    // Skriver korgen till localStorage varje gång den ändras
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
    });
  }

  // Lägger till en produkt. Finns den redan i korgen ökas bara antalet.
  addItem(product: BasketItem['product'], quantity = 1): void {
    this._items.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...items, { product, quantity }];
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    this._items.update((items) =>
      items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  }

  removeItem(productId: number): void {
    this._items.update((items) =>
      items.filter((item) => item.product.id !== productId),
    );
  }

  private readFromStorage(): BasketItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
