import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { errorInterceptor } from './error.interceptor';

describe('errorInterceptor', () => {
  let httpClient: HttpClient;
  let httpController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    httpClient = TestBed.inject(HttpClient);
    httpController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpController.verify();
  });

  it('debe exponer el mensaje del servidor en errores 4xx', (done) => {
    httpClient.post('bp/products', {}).subscribe({
      error: (error: Error) => {
        expect(error.message).toBe('El ID ya existe');
        done();
      },
    });

    httpController.expectOne('bp/products').flush(
      { message: 'El ID ya existe' },
      { status: 404, statusText: 'Not Found' }
    );
  });

  it('debe retornar mensaje genérico si el servidor no envía mensaje', (done) => {
    httpClient.put('bp/products/uno', {}).subscribe({
      error: (error: Error) => {
        expect(error.message).toBe('Ha ocurrido un error inesperado');
        done();
      },
    });

    httpController.expectOne('bp/products/uno').flush({}, { status: 404, statusText: 'Not Found' });
  });

  it('debe retornar error de conexión cuando el status es 0', (done) => {
    httpClient.get('bp/products/verification/uno').subscribe({
      error: (error: Error) => {
        expect(error.message).toBe('Error de conexión, verifica tu red');
        done();
      },
    });

    httpController.expectOne('bp/products/verification/uno').error(new ProgressEvent('error'));
  });

  it('debe retornar error de conexión cuando el status es 500', (done) => {
    httpClient.get('bp/products').subscribe({
      error: (error: Error) => {
        expect(error.message).toBe('Error de conexión, verifica tu red');
        done();
      },
    });

    httpController.expectOne('bp/products').flush(null, { status: 500, statusText: 'Internal Server Error' });
  });
});
