import { ChangeDetectionStrategy, Component, HostListener, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PageSize, Product } from '../../interfaces/product.interface';

@Component({
  selector: 'product-table',
  imports: [],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductTable {

  private readonly router = inject(Router);

  readonly products = input<Product[]>([]);
  readonly pageSize = input<PageSize>(5);

  readonly visibleProducts = computed(() =>
    this.products().slice(0, this.pageSize())
  );

  readonly activeDropdown = signal<string | null>(null);

  @HostListener('document:click')
  closeDropdown(): void {
    this.activeDropdown.set(null);
  }

  dropdown(productId: string, event: MouseEvent): void {
    event.stopPropagation();
    this.activeDropdown.update(id => id === productId ? null : productId);
  }

  editProduct(product: Product, event: MouseEvent): void {
    event.stopPropagation();
    this.router.navigate(['/products/edit', product.id], { state: { product } });
  }
}
