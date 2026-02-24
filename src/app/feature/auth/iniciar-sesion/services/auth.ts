import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { PayloadIniciarSesion, RespuestaIniciarSesion } from '../models/auth.interface';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);
  private baseUrl = signal(environment.apiUrlNormal);
  private router = inject(Router);
  private logoutTimer?: ReturnType<typeof setTimeout>;
  private cerrandoSesion = false; // 👈 Nuevo flag

  
  constructor() { }

  iniciarSesion(datos: PayloadIniciarSesion): Observable<any> {
    const url = `${this.baseUrl()}/auth/login`;
    
    return this.http.post<any>(url, datos);
  }


  guardarSesion(data: RespuestaIniciarSesion){
    localStorage.setItem('auth', JSON.stringify(data));
    localStorage.setItem('token', data.accessToken);
    this.cerrandoSesion = false; // 👈 Reset al guardar sesión
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }

  estaAutenticado(): boolean {
    return this.obtenerToken() !== null;
  }

  estaCerrandoSesion(): boolean { // 👈 Nuevo método
    return this.cerrandoSesion;
  }

  cerrarSesion(): void {
    if (this.cerrandoSesion) return; // 👈 Evita múltiples ejecuciones
    
    this.cerrandoSesion = true;
    localStorage.clear();
    
    if (this.logoutTimer){
      clearTimeout(this.logoutTimer);
    }
    
    this.http.post(`${this.baseUrl()}/auth/logout`, {}).subscribe({
      complete: () => {
        this.router.navigate(['/auth/login']);
        // Reset después de navegar
        setTimeout(() => this.cerrandoSesion = false, 1000);
      },
      error: () => {
        this.router.navigate(['/auth/login']);
        setTimeout(() => this.cerrandoSesion = false, 1000);
      }
    });
  }

  tokenExpirado(): boolean {
    const token = this.obtenerToken();
    if (!token) return true;

    const decoded: JwtPayload = jwtDecode(token);
    if (!decoded.exp) return true;
    return Date.now() > decoded.exp * 1000;
  }

  perfilUsuario(): string | null {
    const authData = localStorage.getItem('auth');
    if (!authData) return null;

    const parsedData: RespuestaIniciarSesion = JSON.parse(authData);
    return parsedData.nombreCompleto;
  }

  obtenerUserId(): number | null {
    const token = this.obtenerToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    if (!decoded.usuarioId) return null;
    return decoded.usuarioId;
  }

  obtenerTerapistaId(): number | null {
    const token = this.obtenerToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    if (!decoded.terapistaId) return null;
    return decoded.terapistaId;
  }

  obtenerLegacyProfesionalId(): number | null {
    const token = this.obtenerToken();
    if (!token) return null;

    const decoded: any = jwtDecode(token);
    if (!decoded.legacyProfesionalId) return null;
    return decoded.legacyProfesionalId;
  }
}