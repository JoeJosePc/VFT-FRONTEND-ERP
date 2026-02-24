import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { RespuestaListarPacientes } from '../models/pacientes.interface';

@Injectable({
  providedIn: 'root'
})
export class PacientesService {
  private http = inject(HttpClient);
  private baseUrl = signal(environment.apiUrl);
  constructor() { }

  obtenerPacientes(page: number = 0, tdoc?: string, documento?: string, nombre?: string, size: number = 10): Observable<RespuestaListarPacientes> {
    let url = `${this.baseUrl()}/admin/pacientes?page=${page}&size=${size}`;
    if (tdoc) {
      url = url + `&tdoc=${tdoc}`
    }

    if (documento) {
      url = url + `&doc=${documento}`
    }

    if (nombre) {
      url = url + `&nom=${nombre}`
    }
    return this.http.get<RespuestaListarPacientes>(url);
  }
}
