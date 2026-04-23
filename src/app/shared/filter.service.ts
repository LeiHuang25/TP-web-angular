import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FilterService {
  categoryTerm = signal<string>('');
  brandTerm = signal<string>('');
  maxPrice = signal<number | null>(null);

  allProducts = signal<any[]>([]);

  uniqueCategories = computed(() => Array.from(new Set(this.allProducts().map(p => p.categorie || p.rayon).filter(n => !!n))));
  uniqueBrands = computed(() => Array.from(new Set(this.allProducts().map(p => p.marque).filter(b => !!b))));

  filterProducts(products: any[]) {
      const hasCat = !!this.categoryTerm();
      const hasBrand = !!this.brandTerm();
      const hasPrice = this.maxPrice() !== null;
      if (!hasCat && !hasBrand && !hasPrice) return products;

      return products.filter(p => {
        const pCat = p.categorie || p.rayon || '';
        const matchCategory = hasCat && pCat.toLowerCase().includes(this.categoryTerm().toLowerCase());
        const matchBrand = hasBrand && (p.marque?.toLowerCase() || '').includes(this.brandTerm().toLowerCase());
        const matchPrice = hasPrice && (p.prix !== undefined && p.prix <= this.maxPrice()!);

        return (!hasCat || matchCategory) && (!hasBrand || matchBrand) && (!hasPrice || matchPrice);
      });
  }
}
