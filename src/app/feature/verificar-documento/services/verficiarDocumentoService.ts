import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { RespuestaVerificarDocumento } from '../models/verificar-documento.interface';

@Injectable({
  providedIn: 'root'
})
export class VerficiarDocumentoService {

  constructor() { }
  private http = inject(HttpClient);
  private baseUrl = signal(environment.apiUrl);
  verificarDocumento(t: string, s: string, d: string) : Observable<RespuestaVerificarDocumento> {
    const body = {
      "t": t,
      "s": s,
      "dni": d
    }
    const url = `${this.baseUrl()}/paciente/hce/verificar`;
    return this.http.post<RespuestaVerificarDocumento>(url, body);
  }

}
