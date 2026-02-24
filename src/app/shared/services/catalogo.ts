import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { RespuestaCatalogoPaciente } from '../models/catalogo.interface';

@Injectable({
  providedIn: 'root'
})
export class Catalogo {
  private http = inject(HttpClient);
  private baseUrl = signal(environment.apiUrlNormal);
  constructor() { }


  obtenerCatalogo(): Observable<RespuestaCatalogoPaciente>{
    const url = `${this.baseUrl()}/catalogos/admin/paciente`;
    
    return this.http.get<RespuestaCatalogoPaciente>(url);
  }
}
