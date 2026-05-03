import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, switchMap } from 'rxjs';

import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product.interface';
import { NotificationToastService } from '../../../../shared/services/notification-toast.service';

@Component({
  selector: 'product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductForm implements OnInit {

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly componentLifecycle = inject(DestroyRef);

  private readonly productService = inject(ProductService);
  private readonly toastService = inject(NotificationToastService);

  readonly isSubmitting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly isEditMode = signal<boolean>(false);

  readonly form = new FormGroup({
    id:            new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]),
    name:          new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]),
    description:   new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]),
    logo:          new FormControl('', [Validators.required]),
    date_release:  new FormControl('', [Validators.required, ProductForm.minDateValidator]),
    date_revision: new FormControl({ value: '', disabled: true }),
  });

  ngOnInit(): void {
    this.form.controls.date_release.valueChanges
      .pipe(takeUntilDestroyed(this.componentLifecycle))
      .subscribe(date => {
        if (!date) return;
        const [y, m, d] = date.split('-');
        this.form.controls.date_revision.setValue(`${Number(y) + 1}-${m}-${d}`);
      });

    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    const product = history.state?.product as Product | undefined;
    if (!product) {
      this.router.navigate(['/products']);
      return;
    }

    this.isEditMode.set(true);
    this.form.controls.id.disable();
    this.form.patchValue(product);
  }

  isInvalid(control: FormControl): boolean {
    return control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.cdr.markForCheck();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const formData = this.form.getRawValue();
    const { id, ...productFields } = formData;

    const saveProduct = this.isEditMode()
      ? this.productService.updateProduct(id!, productFields as Omit<Product, 'id'>)
      : this.productService.verifyProductId(id!).pipe(
          switchMap(exists => {
            if (exists) {
              this.errorMessage.set('Este ID ya existe');
              this.isSubmitting.set(false);
              return EMPTY;
            }
            return this.productService.createProduct(formData as Product);
          })
        );

    saveProduct.subscribe({
      next: ({ message }) => {
        this.toastService.show(message);
        this.router.navigate(['/products']);
      },
      error: (error: Error) => {
        this.isSubmitting.set(false);
        this.errorMessage.set(error.message);
      }
    });
  }

  onReset(): void {
    this.form.reset();
    this.errorMessage.set('');
  }

  private static minDateValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const [y, m, d] = (control.value as string).split('-').map(Number);
    const selected = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today ? null : { minDate: true };
  }
}
