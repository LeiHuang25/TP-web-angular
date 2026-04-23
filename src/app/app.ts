import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { FilterService } from './shared/filter.service';
import { ProductsService } from './shared/products.service';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, Homepage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('ecommerce');
  filterService = inject(FilterService);
  private productService = inject(ProductsService);

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.filterService.allProducts.set(data);
    });
  }
}
