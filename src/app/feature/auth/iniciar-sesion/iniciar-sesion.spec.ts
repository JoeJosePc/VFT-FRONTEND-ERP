import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { IniciarSesion } from './iniciar-sesion';
import { Auth } from './services/auth';
import { ToastService } from '../../../shared/services/toastService';

describe('IniciarSesion', () => {
  let component: IniciarSesion;
  let fixture: ComponentFixture<IniciarSesion>;
  let authServiceSpy: jasmine.SpyObj<Auth>;
  let routerSpy: jasmine.SpyObj<Router>;
  let toastServiceSpy: jasmine.SpyObj<ToastService>;

  beforeEach(async () => {
    const authSpy = jasmine.createSpyObj('Auth', ['iniciarSesion', 'guardarSesion']);
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);
    const toastSpy = jasmine.createSpyObj('ToastService', ['error']);

    await TestBed.configureTestingModule({
      imports: [IniciarSesion],
      providers: [
        { provide: Auth, useValue: authSpy },
        { provide: Router, useValue: routerMock },
        { provide: ToastService, useValue: toastSpy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IniciarSesion);
    component = fixture.componentInstance;
    authServiceSpy = TestBed.inject(Auth) as jasmine.SpyObj<Auth>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    toastServiceSpy = TestBed.inject(ToastService) as jasmine.SpyObj<ToastService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('iniciarSesion', () => {
    const mockCredentials = {
      username: 'admin@vidafisioterapia.com',
      password: 'vida2025',
      portal: 'medico'
    };

    const mockResponse = {
      usuarioId: 1,
      terapistaId: 2,
      nombreCompleto: 'Admin User',
      rol: 'admin',
      portal: 'medico',
      accessToken: 'mock-token'
    };

    it('should call authService.iniciarSesion and guardarSesion on success', () => {
      authServiceSpy.iniciarSesion.and.returnValue(of(mockResponse));

      component.iniciarSesion(mockCredentials);

      expect(authServiceSpy.iniciarSesion).toHaveBeenCalledWith(mockCredentials);
      expect(authServiceSpy.guardarSesion).toHaveBeenCalledWith(mockResponse);
      // Note: router.navigate is commented out in the code, so not called
    });

    it('should show error toast on 401 error', () => {
      const error = { status: 401 };
      authServiceSpy.iniciarSesion.and.returnValue(throwError(() => error));

      component.iniciarSesion(mockCredentials);

      expect(toastServiceSpy.error).toHaveBeenCalledWith('Error de autenticación', 'USUARIO O CONTRASEÑA INCORRECTOS');
    });

    it('should not show error toast for other errors', () => {
      const error = { status: 500 };
      authServiceSpy.iniciarSesion.and.returnValue(throwError(() => error));

      component.iniciarSesion(mockCredentials);

      expect(toastServiceSpy.error).not.toHaveBeenCalled();
    });
  });
});