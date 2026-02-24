import type { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { loaderService } from '../services/loaderService';
import { finalize } from 'rxjs';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
   const loader = inject(loaderService);

  if (req.headers.has('skipLoader')) {
    return next(req);
  }

  loader.show();

  return next(req).pipe(
    finalize(() => loader.hide())
  );
};
