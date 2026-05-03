import { TestBed } from '@angular/core/testing';
import { NotificationToastService } from './notification-toast.service';

describe('NotificationToastService', () => {
  let toastService: NotificationToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    toastService = TestBed.inject(NotificationToastService);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debe mostrar el toast con el mensaje y tipo indicados', () => {
    toastService.show('Algo salió mal', 'error');

    expect(toastService.toast()).toEqual({ message: 'Algo salió mal', type: 'error' });
  });

  it('debe usar "success" como tipo por defecto', () => {
    toastService.show('Operación exitosa');

    expect(toastService.toast()?.type).toBe('success');
  });

  it('debe ocultar el toast después de 3 segundos', () => {
    toastService.show('Mensaje temporal');

    jest.advanceTimersByTime(3000);

    expect(toastService.toast()).toBeNull();
  });
});
