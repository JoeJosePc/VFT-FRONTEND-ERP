import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard } from './auth-guard';
import { Auth } from '../../feature/auth/iniciar-sesion/services/auth';

describe('authGuard', () => {
  let authServiceSpy: jasmine.SpyObj<Auth>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const authSpy = jasmine.createSpyObj('Auth', ['estaAutenticado', 'tokenExpirado', 'cerrarSesion']);
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        { provide: Auth, useValue: authSpy },
        { provide: Router, useValue: routerMock }
      ]
    });

    authServiceSpy = TestBed.inject(Auth) as jasmine.SpyObj<Auth>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should return true if authenticated and token not expired', () => {
    authServiceSpy.estaAutenticado.and.returnValue(true);
    authServiceSpy.tokenExpirado.and.returnValue(false);

    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));

    expect(result).toBeTrue();
    expect(authServiceSpy.cerrarSesion).not.toHaveBeenCalled();
  });

  it('should return false and call cerrarSesion if not authenticated', () => {
    authServiceSpy.estaAutenticado.and.returnValue(false);
    authServiceSpy.tokenExpirado.and.returnValue(false);

    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));

    expect(result).toBeFalse();
    expect(authServiceSpy.cerrarSesion).toHaveBeenCalled();
  });

  it('should return false and call cerrarSesion if token expired', () => {
    authServiceSpy.estaAutenticado.and.returnValue(true);
    authServiceSpy.tokenExpirado.and.returnValue(true);

    const result = TestBed.runInInjectionContext(() => authGuard(null as any, null as any));

    expect(result).toBeFalse();
    expect(authServiceSpy.cerrarSesion).toHaveBeenCalled();
  });
});