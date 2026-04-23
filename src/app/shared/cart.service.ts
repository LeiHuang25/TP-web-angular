import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface CartItem {
  product: any;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  products = signal<CartItem[]>([]);
  private platformId = inject(PLATFORM_ID);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('cart');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            // Migrate old localStorage (where products were saved directly instead of {product, quantity})
            const valid = parsed.map(item => {
              if (item && item.product === undefined) {
                return { product: item, quantity: 1 };
              }
              return item;
            });
            this.products.set(valid);
          }
        } catch (e) {
          console.error('Failed to parse cart', e);
        }
      }
      
      effect(() => {
        localStorage.setItem('cart', JSON.stringify(this.products()));
      });
    }
  }

  addToCart(product: any) {
    this.products.update(items => {
      const existing = items.find(i => i.product?.nom === product.nom);
      if (existing) {
        return items.map(i => i.product?.nom === product.nom ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  removeFromCart(product: any) {
    this.products.update(items => {
      const existing = items.find(i => i.product?.nom === product.nom);
      if (existing) {
        if (existing.quantity > 1) {
          return items.map(i => i.product?.nom === product.nom ? { ...i, quantity: i.quantity - 1 } : i);
        } else {
          return items.filter(i => i.product?.nom !== product.nom);
        }
      }
      return items;
    });
  }
}
