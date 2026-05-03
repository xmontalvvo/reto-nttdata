import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { ProductTable } from '../../components/product-table/product-table';
import { PageSize, Product } from '../../interfaces/product.interface';

@Component({
  selector: 'product-list',
  imports: [ProductTable, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList implements OnInit {

  private readonly productService = inject(ProductService);
  private readonly componentLifecycle = inject(DestroyRef);

  private readonly allProducts = signal<Product[]>([]);
  private readonly searchTerm = signal<string>('');

  readonly pageSize = signal<PageSize>(5);
  readonly loadError = signal<string>('');

  readonly products = computed(() => {
    const term = this.searchTerm().toLowerCase();

    return term
      ? this.allProducts().filter(({ name }) => name?.toLowerCase().includes(term))
      : this.allProducts();
  });

  ngOnInit(): void {
    this.productService.getProducts()
      .pipe(takeUntilDestroyed(this.componentLifecycle))
      .subscribe({
        next: products => this.allProducts.set(products),
        error: (error: Error) => this.loadError.set(error.message)
      });
  }

  onSearch(term: string): void {
    this.searchTerm.set(term);
  }

  onPageSizeChange(size: number): void {
    this.pageSize.set(size as PageSize);
  }
}
