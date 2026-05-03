import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ProductTable } from './product-table';
import { Product } from '../../interfaces/product.interface';

const productsData: Product[] = [
  { id: 'uno',  name: 'Tarjetas de Crédito',  description: 'Tarjeta de consumo bajo la modalidad de crédito', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg', date_release: '2026-01-01', date_revision: '2027-01-01' },
  { id: 'dos',  name: 'Tarjeta de Débito', description: 'Tarjeta de consumo bajo la modalidad de débito', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-travel-400x225.jpg', date_release: '2025-02-01', date_revision: '2026-02-01' },
  { id: 'tres', name: 'Crédito Personal',  description: 'Préstamo personal para uso general', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-regalo-400x225.jpg', date_release: '2025-03-01', date_revision: '2026-03-01' },
  { id: 'cuatro', name: 'Crédito Microcredito', description: 'Crédito pequeño para uso general', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-regalo-400x225.jpg', date_release: '2025-04-01', date_revision: '2026-04-01' },
  { id: 'cinco',  name: 'Crédito para Vivienda', description: 'Crédito para la compra de vivienda', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-regalo-400x225.jpg', date_release: '2025-05-01', date_revision: '2026-05-01' },
  { id: 'seis',   name: 'Tarjeta Black ', description: 'Tarjeta de crédito premium', logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/panama/pague-con-visa/cards/prepagas/tarjeta-regalo-400x225.jpg', date_release: '2025-06-01', date_revision: '2026-06-01' },
];

describe('ProductTable', () => {
  let componentRef: ComponentFixture<ProductTable>;
  let productTable: ProductTable;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductTable],
      providers: [provideRouter([])],
    }).compileComponents();

    componentRef = TestBed.createComponent(ProductTable);
    productTable = componentRef.componentInstance;
    router = TestBed.inject(Router);
  });

  it('debe mostrar solo los productos según el pageSize', () => {
    componentRef.componentRef.setInput('products', productsData);
    componentRef.componentRef.setInput('pageSize', 5);
    componentRef.detectChanges();

    const tableRows = componentRef.nativeElement.querySelectorAll('tbody tr');
    expect(tableRows.length).toBe(5);
  });

  it('debe mostrar el mensaje vacío cuando no hay productos', () => {
    componentRef.componentRef.setInput('products', []);
    componentRef.detectChanges();

    const emptyCell = componentRef.nativeElement.querySelector('td[colspan="6"]');
    expect(emptyCell?.textContent?.trim()).toBe('No se encontraron productos financieros');
  });

  it('dropdown() debe abrir el menú del producto clickeado', () => {
    const clickEvent = new MouseEvent('click');
    productTable.dropdown('uno', clickEvent);

    expect(productTable.activeDropdown()).toBe('uno');
  });

  it('dropdown() debe cerrarse si se vuelve a clickear el mismo producto', () => {
    const clickEvent = new MouseEvent('click');
    productTable.dropdown('uno', clickEvent);
    productTable.dropdown('uno', clickEvent);

    expect(productTable.activeDropdown()).toBeNull();
  });

  it('closeDropdown() debe cerrar el dropdown activo', () => {
    const clickEvent = new MouseEvent('click');
    productTable.dropdown('uno', clickEvent);
    productTable.closeDropdown();

    expect(productTable.activeDropdown()).toBeNull();
  });

  it('editProduct() debe navegar a la ruta de edición con el producto en el state', () => {
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    const selectedProduct = productsData[0];
    const clickEvent = new MouseEvent('click');

    productTable.editProduct(selectedProduct, clickEvent);

    expect(navigateSpy).toHaveBeenCalledWith(
      ['/products/edit', 'uno'],
      { state: { product: selectedProduct } }
    );
  });
});
