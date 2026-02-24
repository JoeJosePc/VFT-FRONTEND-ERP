import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../../feature/auth/iniciar-sesion/services/auth';
import { catchError, EMPTY } from 'rxjs';
import { ToastService } from '../../shared/services/toastService';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const token = auth.obtenerToken();
  const toastService = inject(ToastService);

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req).pipe(
    catchError(err => {
      if (err.status === 401) {

        if (err.error.path !== "/api/auth/login") {
          if (!auth.estaCerrandoSesion()) {
            toastService.error('Sesión expirada', 'Por favor, vuelve a iniciar sesión');
            auth.cerrarSesion();
          }
          return EMPTY;
        }

        auth.cerrarSesion();
      }
      throw err;
    })
  );
};