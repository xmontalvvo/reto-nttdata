import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { NotificationToastComponent } from './notification-toast.component';
import { NotificationToastService } from '../../services/notification-toast.service';

describe('NotificationToastComponent', () => {
  let componentRef: ComponentFixture<NotificationToastComponent>;
  let toastService: NotificationToastService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationToastComponent],
    }).compileComponents();

    componentRef = TestBed.createComponent(NotificationToastComponent);
    toastService = TestBed.inject(NotificationToastService);
  });

  it('no debe mostrar nada cuando no hay toast activo', () => {
    componentRef.detectChanges();
    const html = componentRef.nativeElement as HTMLElement;

    expect(html.querySelector('.toast')).toBeNull();
  });

  it('debe mostrar el mensaje cuando el servicio emite un toast', () => {
    toastService.show('Producto creado');
    componentRef.detectChanges();
    const html = componentRef.nativeElement as HTMLElement;

    expect(html.querySelector('.toast')?.textContent?.trim()).toBe('Producto creado');
  });

  it('debe aplicar la clase toast-success cuando el tipo es éxito', () => {
    toastService.show('Operación exitosa');
    componentRef.detectChanges();
    const toast = (componentRef.nativeElement as HTMLElement).querySelector('.toast');

    expect(toast?.classList).toContain('toast-success');
  });

  it('debe aplicar la clase toast-error cuando el tipo es error', () => {
    toastService.show('Algo salió mal', 'error');
    componentRef.detectChanges();
    const toast = (componentRef.nativeElement as HTMLElement).querySelector('.toast');

    expect(toast?.classList).toContain('toast-error');
  });
});
