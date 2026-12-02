
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap, catchError, throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Solicitud HTTP:', req.method, req.url);

  return next(req).pipe(

    tap(evento => {
      if (evento instanceof HttpResponse) {
        console.log('Respuesta HTTP:', evento.status, req.url);
      }
    }),

    catchError(error => {
      console.error('Error HTTP:', error.status, req.url);

      return throwError(() => error);
    })

  );

};
