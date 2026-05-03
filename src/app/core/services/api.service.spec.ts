import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { environment } from '../../../environments/environment';

describe('ApiService', () => {
  let apiService: ApiService;
  let httpController: HttpTestingController;

  beforeEach(() => {
    environment.apiUrl = 'http://api.test';

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    apiService = TestBed.inject(ApiService);
    httpController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpController.verify();
  });

  it('Debe realizar una petición GET a la URL correcta', () => {
    apiService.get('bp/products').subscribe();

    const pendingRequest = httpController.expectOne('http://api.test/bp/products');
    expect(pendingRequest.request.method).toBe('GET');
    pendingRequest.flush([]);
  });

  it('Debe realizar una petición POST con el cuerpo indicado', () => {
    const body = { name: 'Tarjeta de debito' };
    apiService.post('bp/products', body).subscribe();

    const pendingRequest = httpController.expectOne('http://api.test/bp/products');
    expect(pendingRequest.request.method).toBe('POST');
    expect(pendingRequest.request.body).toEqual(body);
    pendingRequest.flush({});
  });

  it('Debe realizar una petición PUT con el cuerpo indicado', () => {
    const body = { name: 'Tarjeta de credito' };
    apiService.put('bp/products/uno', body).subscribe();

    const pendingRequest = httpController.expectOne('http://api.test/bp/products/uno');
    expect(pendingRequest.request.method).toBe('PUT');
    expect(pendingRequest.request.body).toEqual(body);
    pendingRequest.flush({});
  });
});
