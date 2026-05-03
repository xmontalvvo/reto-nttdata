# Reto Técnico - Front End Angular

Aplicación para la gestión de productos financieros de un banco, desarrollada con Angular 20, TypeScript, CSS y Jest.

## Requisitos

- Node.js v18 o superior
- npm v9 o superior
- Angular CLI v20

## Instalación

```bash
npm install --legacy-peer-deps
```

> Se requiere `--legacy-peer-deps` porque algunas dependencias de testing (`@angular-builders/jest`, `jest-preset-angular`) aún no declaran compatibilidad oficial con Angular 20 y genera conflictos.

## Ejecución de backend

La aplicación consume API local.

El mismo, una vez ejecutado (`npm run start:dev`) queda disponible en `http://localhost:3002`

## Ejecución de proyecto

```bash
ng serve
```

Abrir navegador en `http://localhost:4200`. La aplicación redirige automáticamente a `/products`.

## Pruebas unitarias

```bash
# Ejecución de pruebas unitarias
ng test

# Pruebas unitarias con reporte de cobertura
ng test --coverage
```

El reporte de cobertura se genera en la carpeta `coverage/`
