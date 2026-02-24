import { inject } from '@angular/core';
import { Router, type CanMatchFn } from '@angular/router';

export const guestGuard: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  if (token) {
    router.navigate(['/dashboard/pacientes']);
    return false;
  }

  return true;
};
