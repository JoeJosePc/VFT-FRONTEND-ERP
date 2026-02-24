import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { Auth } from './auth';
import { environment } from '../../../../../environments/environment';

describe('Auth', () => {
  let service: Auth;
  let httpMock: HttpTestingController;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        Auth,
        { provide: Router, useValue: routerMock }
      ]
    });

    service = TestBed.inject(Auth);
    httpMock = TestBed.inject(HttpTestingController);
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('iniciarSesion', () => {
    it('should send POST request to login endpoint', () => {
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

      service.iniciarSesion(mockCredentials).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${environment.apiUrl}/auth/login`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockCredentials);
      req.flush(mockResponse);
    });
  });

  describe('guardarSesion', () => {
    it('should save session data to localStorage', () => {
      const mockData = {
        usuarioId: 1,
        terapistaId: 2,
        nombreCompleto: 'Admin User',
        rol: 'admin',
        portal: 'medico',
        accessToken: 'mock-token'
      };

      service.guardarSesion(mockData);

      expect(localStorage.getItem('auth')).toBe(JSON.stringify(mockData));
      expect(localStorage.getItem('token')).toBe('mock-token');
    });
  });

  describe('obtenerToken', () => {
    it('should return token from localStorage', () => {
      localStorage.setItem('token', 'mock-token');
      expect(service.obtenerToken()).toBe('mock-token');
    });

    it('should return null if no token', () => {
      expect(service.obtenerToken()).toBeNull();
    });
  });

  describe('estaAutenticado', () => {
    it('should return true if token exists', () => {
      localStorage.setItem('token', 'mock-token');
      expect(service.estaAutenticado()).toBeTrue();
    });

    it('should return false if no token', () => {
      expect(service.estaAutenticado()).toBeFalse();
    });
  });

  describe('cerrarSesion', () => {
    it('should clear localStorage and navigate to login', () => {
      localStorage.setItem('token', 'mock-token');
      localStorage.setItem('auth', 'mock-auth');

      service.cerrarSesion();

      expect(localStorage.getItem('token')).toBeNull();
      expect(localStorage.getItem('auth')).toBeNull();
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth/login']);
    });

    it('should send logout request', () => {
      spyOn(service['http'], 'post').and.callThrough();

      service.cerrarSesion();

      expect(service['http'].post).toHaveBeenCalledWith(`${environment.apiUrl}/auth/logout`, {});
    });
  });

  describe('tokenExpirado', () => {
    it('should return true if no token', () => {
      expect(service.tokenExpirado()).toBeTrue();
    });

    it('should return true if token has no exp', () => {
      localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c');
      expect(service.tokenExpirado()).toBeTrue();
    });

    it('should return true if token is expired', () => {
      const expiredToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjJ9.4Adcj3UFYzPUVaVF43FmMABMgEpMkBqiM1xx9Y1JL5c';
      localStorage.setItem('token', expiredToken);
      expect(service.tokenExpirado()).toBeTrue();
    });

    it('should return false if token is valid', () => {
      // Create a token that expires in the future (1 hour from now)
      const futureExp = Math.floor(Date.now() / 1000) + 3600; // 1 hour from now
      const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
      const payload = btoa(JSON.stringify({
        sub: '1234567890',
        name: 'John Doe',
        iat: Math.floor(Date.now() / 1000),
        exp: futureExp
      }));
      const signature = 'mock-signature';
      const validToken = `${header}.${payload}.${signature}`;

      spyOn(service as any, 'obtenerToken').and.returnValue(validToken);
      expect(service.tokenExpirado()).toBeFalse();
    });
  });

  describe('perfilUsuario', () => {
    it('should return user name from localStorage', () => {
      const mockAuth = {
        usuarioId: 1,
        terapistaId: 2,
        nombreCompleto: 'Admin User',
        rol: 'admin',
        portal: 'medico',
        accessToken: 'mock-token'
      };
      localStorage.setItem('auth', JSON.stringify(mockAuth));
      expect(service.perfilUsuario()).toBe('Admin User');
    });

    it('should return null if no auth data', () => {
      expect(service.perfilUsuario()).toBeNull();
    });
  });

  describe('obtenerUserId', () => {
    it('should return userId from token', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c3VhcmlvSWQiOjEyMywiaWF0IjoxNTE2MjM5MDIyfQ.mock';
      localStorage.setItem('token', token);
      expect(service.obtenerUserId()).toBe(123);
    });

    it('should return null if no token or no usuarioId', () => {
      expect(service.obtenerUserId()).toBeNull();
    });
  });

  describe('obtenerTerapistaId', () => {
    it('should return terapistaId from token', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZXJhcGlzdGFJZCI6NDU2LCJpYXQiOjE1MTYyMzkwMjJ9.mock';
      localStorage.setItem('token', token);
      expect(service.obtenerTerapistaId()).toBe(456);
    });

    it('should return null if no token or no terapistaId', () => {
      expect(service.obtenerTerapistaId()).toBeNull();
    });
  });

  describe('obtenerLegacyProfesionalId', () => {
    it('should return legacyProfesionalId from token', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsZWdhY3lQcm9mZXNpb25hbElkIjo3ODksImlhdCI6MTUxNjIzOTAyMn0.mock';
      localStorage.setItem('token', token);
      expect(service.obtenerLegacyProfesionalId()).toBe(789);
    });

    it('should return null if no token or no legacyProfesionalId', () => {
      expect(service.obtenerLegacyProfesionalId()).toBeNull();
    });
  });
});