import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ProductForm } from './product-form';
import { ProductService } from '../../services/product.service';
import { NotificationToastService } from '../../../../shared/services/notification-toast.service';
import { Product } from '../../interfaces/product.interface';

const productData: Product = {
  id: 'uno',
  name: 'Tarjetas de Crédito',
  description: 'Tarjeta de consumo bajo la modalidad de crédito',
  logo: 'https://www.visa.com.ec/dam/VCOM/regional/lac/SPA/Default/Pay%20With%20Visa/Tarjetas/visa-signature-400x225.jpg',
  date_release: '2027-01-01',
  date_revision: '2028-01-01',
};

function fillValidForm(productForm: ProductForm): void {
  productForm.form.patchValue({
    id: productData.id,
    name: productData.name,
    description: productData.description,
    logo: productData.logo,
    date_release: productData.date_release,
  });
}

describe('ProductForm', () => {
  let componentRef: ComponentFixture<ProductForm>;
  let productForm: ProductForm;
  let router: Router;
  let productService: jest.Mocked<ProductService>;
  let routeParamGet: jest.Mock;

  beforeEach(async () => {
    routeParamGet = jest.fn().mockReturnValue(null);

    await TestBed.configureTestingModule({
      imports: [ProductForm],
      providers: [
        provideRouter([]),
        {
          provide: ProductService,
          useValue: {
            createProduct: jest.fn(),
            updateProduct: jest.fn(),
            verifyProductId: jest.fn(),
          },
        },
        {
          provide: NotificationToastService,
          useValue: { show: jest.fn() },
        },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: routeParamGet } } },
        },
      ],
    }).compileComponents();

    componentRef = TestBed.createComponent(ProductForm);
    productForm = componentRef.componentInstance;
    router = TestBed.inject(Router);
    productService = TestBed.inject(ProductService) as jest.Mocked<ProductService>;
  });

  describe('ngOnInit creación', () => {
    it('no debe activar el modo edición si no hay ID en la ruta', () => {
      componentRef.detectChanges();

      expect(productForm.isEditMode()).toBe(false);
    });

    it('debe calcular date_revision con un año más al cambiar date_release', () => {
      componentRef.detectChanges();
      productForm.form.controls.date_release.setValue('2030-06-15');

      expect(productForm.form.controls.date_revision.value).toBe('2031-06-15');
    });
  });

  describe('ngOnInit modo edición', () => {
    beforeEach(() => {
      routeParamGet.mockReturnValue('trj-deb');
      window.history.pushState({ product: productData }, '');
    });

    it('debe activar el modo edición y cargar los datos del producto', () => {
      componentRef.detectChanges();

      expect(productForm.isEditMode()).toBe(true);
      expect(productForm.form.getRawValue().name).toBe(productData.name);
    });

    it('debe redirigir a /products si no hay producto en el state', () => {
      window.history.pushState({}, '');
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
      componentRef.detectChanges();

      expect(navigateSpy).toHaveBeenCalledWith(['/products']);
    });
  });

  describe('isInvalid()', () => {
    it('debe retornar true si el control es inválido y fue tocado', () => {
      const idControl = productForm.form.controls.id;
      idControl.markAsTouched();

      expect(productForm.isInvalid(idControl)).toBe(true);
    });

    it('debe retornar false si el control no fue tocado', () => {
      const idControl = productForm.form.controls.id;

      expect(productForm.isInvalid(idControl)).toBe(false);
    });
  });

  describe('onSubmit()', () => {
    it('debe marcar todos los campos como tocados si el formulario es inválido', () => {
      componentRef.detectChanges();
      productForm.onSubmit();

      expect(productForm.form.controls.id.touched).toBe(true);
      expect(productForm.form.controls.name.touched).toBe(true);
    });

    it('en modo creación debe mostrar error si el ID ya existe', () => {
      productService.verifyProductId.mockReturnValue(of(true));
      componentRef.detectChanges();
      fillValidForm(productForm);

      productForm.onSubmit();

      expect(productForm.errorMessage()).toBe('Este ID ya existe');
    });

    it('en modo creación debe crear el producto y navegar si el ID no existe', () => {
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(of({ message: 'Product added successfully', data: productData }));
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
      componentRef.detectChanges();
      fillValidForm(productForm);

      productForm.onSubmit();

      expect(productService.createProduct).toHaveBeenCalled();
      expect(navigateSpy).toHaveBeenCalledWith(['/products']);
    });

    it('en modo edición debe actualizar el producto y navegar', () => {
      routeParamGet.mockReturnValue('trj-deb');
      window.history.pushState({ product: productData }, '');
      productService.updateProduct.mockReturnValue(of({ message: 'Product updated successfully', data: productData }));
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
      componentRef.detectChanges();

      productForm.onSubmit();

      expect(productService.updateProduct).toHaveBeenCalled();
      expect(navigateSpy).toHaveBeenCalledWith(['/products']);
    });

    it('debe mostrar el error del servidor si falla el guardado', () => {
      productService.verifyProductId.mockReturnValue(of(false));
      productService.createProduct.mockReturnValue(throwError(() => new Error('Error de conexión, verifica tu red')));
      componentRef.detectChanges();
      fillValidForm(productForm);

      productForm.onSubmit();

      expect(productForm.errorMessage()).toBe('Error de conexión, verifica tu red');
    });
  });

  describe('onReset()', () => {
    it('debe limpiar el formulario y el mensaje de error', () => {
      componentRef.detectChanges();
      fillValidForm(productForm);
      productForm.errorMessage.set('Hubo un error');

      productForm.onReset();

      expect(productForm.form.controls.id.value).toBeNull();
      expect(productForm.errorMessage()).toBe('');
    });
  });

  describe('minDateValidator', () => {
    it('debe marcar error si la fecha es anterior a hoy', () => {
      productForm.form.controls.date_release.setValue('2020-01-01');

      expect(productForm.form.controls.date_release.errors).toEqual({ minDate: true });
    });

    it('debe ser válido si la fecha es futura', () => {
      productForm.form.controls.date_release.setValue('2030-01-01');

      expect(productForm.form.controls.date_release.errors).toBeNull();
    });
  });
});
