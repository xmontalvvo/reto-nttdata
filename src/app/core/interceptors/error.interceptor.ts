import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';

import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((httpError: HttpErrorResponse) =>
      throwError(() => new Error(parseHttpError(httpError)))
    )
  );

function parseHttpError(httpError: HttpErrorResponse): string {
  if (httpError.status === 0 || httpError.status === 500) return 'Error de conexión, verifica tu red';
  return httpError.error?.message ?? 'Ha ocurrido un error inesperado';
}
