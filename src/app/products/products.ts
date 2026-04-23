import { Component, inject, signal, computed } from '@angular/core';
import { ProductsService } from '../shared/products.service';
import { CartService } from '../shared/cart.service';
import { FilterService } from '../shared/filter.service';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html'
})
export class Products {
  private service = inject(ProductsService);
  private cartService = inject(CartService);
  private filterService = inject(FilterService);
  
  products = signal<any[]>([]);

  filteredProducts = computed(() => this.filterService.filterProducts(this.products()));

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products.set(data);
    });
  }

  addToCart(p: any) {
    this.cartService.addToCart(p);
  }
}

