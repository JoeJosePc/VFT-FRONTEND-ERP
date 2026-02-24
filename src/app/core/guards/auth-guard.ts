import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Auth } from '../../feature/auth/iniciar-sesion/services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (!auth.estaAutenticado() || auth.tokenExpirado()) {
    auth.cerrarSesion();
    return false;
  }

  return true;
};
