import { Injectable, signal, computed, effect } from '@angular/core';
import { ProductModel } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private saved = localStorage.getItem('cart');
  items = signal<ProductModel[]>(this.saved ? JSON.parse(this.saved) : []);

  total = computed(() =>
    this.items().reduce((sum, item) => sum + (item.price || 0), 0)
  );

  constructor() {
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.items()));
    });
  }

  addToCart(product: ProductModel) {
    this.items.update(items => [...items, product]);
    console.log('Added to cart:', product);
  }

  removeFromCart(id: number) {
    this.items.update(items => items.filter(p => p.id !== id));
  }

  clearCart() {
    this.items.set([]);
  }

  getItems() {
    return this.items();
  }
}
