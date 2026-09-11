import { Product } from './products';

export interface BasketItem {
  product: Product;
  quantity: number;
}
