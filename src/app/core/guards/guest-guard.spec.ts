import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { guestGuard } from './guest-guard';

describe('guestGuard', () => {
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const routerMock = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: routerMock }
      ]
    });

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should return true if no token in localStorage', () => {
    const result = TestBed.runInInjectionContext(() => guestGuard(null as any, null as any));
    expect(result).toBeTrue();
  });

  it('should return false if token exists in localStorage', () => {
    localStorage.setItem('token', 'mock-token');
    const result = TestBed.runInInjectionContext(() => guestGuard(null as any, null as any));
    expect(result).toBeFalse();
  });
});