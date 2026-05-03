import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ProductService } from './product.service';
import { ApiService } from '../../../core/services/api.service';
import { Product } from '../interfaces/product.interface';

const productData: Product = {
  id: 'uno',
  name: 'Tarjetas de Crédito',
  description: 'Tarjeta de consumo bajo la modalidad de crédito',
  logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg',
  date_release: '2026-01-01',
  date_revision: '2027-01-01',
};

describe('ProductService', () => {
  let productService: ProductService;
  let apiService: jest.Mocked<Pick<ApiService, 'get' | 'post' | 'put'>>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductService,
        { provide: ApiService, useValue: { get: jest.fn(), post: jest.fn(), put: jest.fn() } },
      ],
    });

    productService = TestBed.inject(ProductService);
    apiService = TestBed.inject(ApiService) as jest.Mocked<ApiService>;
  });

  it('debe extraer la lista de productos financieros de data del response', (done) => {
    apiService.get.mockReturnValue(of({ data: [productData] }));

    productService.getProducts().subscribe(products => {
      expect(products).toEqual([productData]);
      done();
    });
  });

  it('debe llamar al endpoint correcto con el producto', (done) => {
    apiService.post.mockReturnValue(of({ message: 'Product added successfully', data: productData }));

    productService.createProduct(productData).subscribe(response => {
      expect(apiService.post).toHaveBeenCalledWith('bp/products', productData);
      expect(response.message).toBe('Product added successfully');
      done();
    });
  });

  it('debe propagar el error cuando el ID ya existe en la DB', (done) => {
    apiService.post.mockReturnValue(throwError(() => new Error('Duplicate identifier found in the database')));

    productService.createProduct(productData).subscribe({
      error: (serverError: Error) => {
        expect(serverError.message).toBe('Duplicate identifier found in the database');
        done();
      },
    });
  });

  it('debe llamar al endpoint con el ID del producto', (done) => {
    const { id, ...productFields } = productData;
    const updatedFields = { ...productFields, name: 'Nombre actualizado' };
    apiService.put.mockReturnValue(of({ message: 'Product updated successfully', data: updatedFields }));

    productService.updateProduct('uno', updatedFields).subscribe(response => {
      expect(apiService.put).toHaveBeenCalledWith('bp/products/uno', updatedFields);
      expect(response.message).toBe('Product updated successfully');
      done();
    });
  });

  it('debe propagar el error cuando el producto no existe', (done) => {
    const { id, ...productFields } = productData;
    apiService.put.mockReturnValue(throwError(() => new Error('Not product found with that identifier')));

    productService.updateProduct('inexistente', productFields).subscribe({
      error: (serverError: Error) => {
        expect(serverError.message).toBe('Not product found with that identifier');
        done();
      },
    });
  });

  it('debe retornar true cuando el ID existe en la DB', (done) => {
    apiService.get.mockReturnValue(of(true));

    productService.verifyProductId('uno').subscribe(idExists => {
      expect(idExists).toBe(true);
      done();
    });
  });

  it('debe retornar false cuando el ID no existe', (done) => {
    apiService.get.mockReturnValue(of(false));

    productService.verifyProductId('nuevo').subscribe(idExists => {
      expect(apiService.get).toHaveBeenCalledWith('bp/products/verification/nuevo');
      expect(idExists).toBe(false);
      done();
    });
  });
});
