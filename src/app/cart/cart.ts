import { Component, inject, computed } from '@angular/core';
import { CartService } from '../shared/cart.service';
import { FilterService } from '../shared/filter.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.html'
})
export class Cart {
  private cartService = inject(CartService);
  private filterService = inject(FilterService);
  
  items = this.cartService.products;

  filteredItems = computed(() => {
    const rawProducts = this.items().filter(i => i.product).map(i => i.product);
    const validProducts = this.filterService.filterProducts(rawProducts);
    return this.items().filter(i => i.product && validProducts.includes(i.product));
  });

  ngOnInit() {}

  removeFromCart(item: any) {
    this.cartService.removeFromCart(item.product);
  }

  addToCart(item: any) {
    this.cartService.addToCart(item.product);
  }
}
