import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ProductList } from './product-list';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product.interface';

const productsData: Product[] = [
  { id: 'uno',  name: 'Tarjetas de Crédito',  description: 'Tarjeta de consumo bajo la modalidad de crédito', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg', date_release: '2026-01-01', date_revision: '2027-01-01' },
  { id: 'dos',  name: 'Tarjeta de Débito', description: 'Tarjeta de consumo bajo la modalidad de débito', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-travel-400x225.jpg', date_release: '2025-02-01', date_revision: '2026-02-01' },
  { id: 'tres', name: 'Crédito Personal',  description: 'Préstamo personal para uso general', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-regalo-400x225.jpg', date_release: '2025-03-01', date_revision: '2026-03-01' },
];

describe('ProductList', () => {
  let componentRef: ComponentFixture<ProductList>;
  let productList: ProductList;
  let productService: jest.Mocked<Pick<ProductService, 'getProducts'>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [
        provideRouter([]),
        { provide: ProductService, useValue: { getProducts: jest.fn().mockReturnValue(of(productsData)) } },
      ],
    }).compileComponents();

    componentRef = TestBed.createComponent(ProductList);
    productList = componentRef.componentInstance;
    productService = TestBed.inject(ProductService) as jest.Mocked<ProductService>;
  });

  it('debe cargar los productos al inicializar', () => {
    componentRef.detectChanges();

    expect(productList.products()).toEqual(productsData);
  });

  it('debe mostrar el error si falla la carga de productos', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('Error de conexión, verifica tu red')));
    componentRef.detectChanges();

    expect(productList.loadError()).toBe('Error de conexión, verifica tu red');
  });

  it('onSearch() debe filtrar productos por nombre', () => {
    componentRef.detectChanges();

    productList.onSearch('tarjeta');

    expect(productList.products()).toEqual([productsData[0], productsData[1]]);
  });

  it('onSearch() debe retornar todos los productos si el término está vacío', () => {
    componentRef.detectChanges();
    productList.onSearch('tarjeta');

    productList.onSearch('');

    expect(productList.products()).toEqual(productsData);
  });

  it('onPageSizeChange() debe actualizar el pageSize', () => {
    productList.onPageSizeChange(10);

    expect(productList.pageSize()).toBe(10);
  });
});
