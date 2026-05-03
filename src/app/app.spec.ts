import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('Componente principal', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('debe crear el componente correctamente', () => {
    const componentRef = TestBed.createComponent(App);
    expect(componentRef.componentInstance).toBeTruthy();
  });

  it('debe renderizar el encabezado principal', () => {
    const componentRef = TestBed.createComponent(App);
    componentRef.detectChanges();
    const html = componentRef.nativeElement as HTMLElement;
    expect(html.querySelector('.main-header')).toBeTruthy();
  });

  it('el logo debe redirigir a la ruta de productos', () => {
    const componentRef = TestBed.createComponent(App);
    componentRef.detectChanges();
    const html = componentRef.nativeElement as HTMLElement;
    const logo = html.querySelector('.logo');
    expect(logo?.getAttribute('routerlink')).toBe('/products');
  });

  it('debe incluir el punto de montaje de rutas', () => {
    const componentRef = TestBed.createComponent(App);
    componentRef.detectChanges();
    const html = componentRef.nativeElement as HTMLElement;
    expect(html.querySelector('router-outlet')).toBeTruthy();
  });
});
