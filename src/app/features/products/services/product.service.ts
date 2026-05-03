import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ENDPOINTS } from '../constants/endpoints';
import { ApiResponse } from '../../../core/interfaces/api-response.interface';
import { Product } from '../interfaces/product.interface';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiService);

  getProducts(): Observable<Product[]> {
    return this.api.get<ApiResponse<Product[]>>(ENDPOINTS.PRODUCTS).pipe(
      map(response => response.data)
    );
  }

  createProduct(product: Product): Observable<ApiResponse<Product>> {
    return this.api.post<ApiResponse<Product>>(ENDPOINTS.PRODUCTS, product);
  }

  updateProduct(id: string, product: Omit<Product, 'id'>): Observable<ApiResponse<Product>> {
    return this.api.put<ApiResponse<Product>>(`${ENDPOINTS.PRODUCTS}/${id}`, product);
  }

  verifyProductId(id: string): Observable<boolean> {
    return this.api.get<boolean>(`${ENDPOINTS.VERIFICATION}/${id}`);
  }

}
