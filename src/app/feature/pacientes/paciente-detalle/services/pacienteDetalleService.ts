import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { RespuestaDetalleHC, RespuestaDetallePaciente } from '../models/paciente-detalle.interface';

@Injectable({
  providedIn: 'root'
})
export class PacienteDetalleService {
  private http = inject(HttpClient);
  private baseUrl = signal(environment.apiUrl);
  constructor() { }

  obtenerPacienteDetalle(id: string | null): Observable<RespuestaDetallePaciente> {
    const url = `${this.baseUrl()}/admin/pacientes/${id}`;
    return this.http.get<RespuestaDetallePaciente>(url);
  }

  obtenerPacienteHCE(id: string | null): Observable<RespuestaDetalleHC> {
    const url = `${this.baseUrl()}/admin/pacientes/${id}/hce`;
    return this.http.get<RespuestaDetalleHC>(url);
  }

  obtenerPacientePdfHCE(id: number | null): Observable<any> {
    return this.http.get(
      `${this.baseUrl()}/admin/pacientes/${id}/hce/pdf`,
      {
        responseType: 'blob',
        observe: 'response'

      }
    );
  }

  editarUsuario(id: number, form: RespuestaDetallePaciente) {
    const url = `${this.baseUrl()}/admin/pacientes/${id}`;
    return this.http.put<RespuestaDetalleHC>(url, form);
  }

}
