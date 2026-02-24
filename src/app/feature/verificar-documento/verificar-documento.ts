// verificar-documento.component.ts
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { VerficiarDocumentoService } from './services/verficiarDocumentoService';
import { CardModule } from 'primeng/card';
import { RespuestaVerificarDocumento } from './models/verificar-documento.interface';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-verificar-documento',
  imports: [CardModule, DividerModule],
  templateUrl: './verificar-documento.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerificarDocumento implements OnInit {
  private t = signal<string | null>(null);
  private s = signal<string | null>(null);
  private d = signal<string | null>(null);

  fechaValidacion = signal<string>('');
  datosValidados = signal<RespuestaVerificarDocumento | null>(null);

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly router: Router,
    private readonly verificarDocumentoService: VerficiarDocumentoService
  ) {
    const t = this.activatedRoute.snapshot.queryParamMap.get('t');
    const s = this.activatedRoute.snapshot.queryParamMap.get('s');
    const d = this.activatedRoute.snapshot.queryParamMap.get('d');

    if (!t || !s || !d) {
      console.error('Faltan parámetros requeridos');
      this.router.navigate(['/']);
      return;
    } else {
      this.t.set(t);
      this.s.set(s);
      this.d.set(d);

      const now = new Date();
      const opciones: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      this.fechaValidacion.set(now.toLocaleString('es-PE', opciones));
    }
  }

  ngOnInit(): void {
    this.verificarDocumento();
  }

  private verificarDocumento() {
    this.verificarDocumentoService.verificarDocumento(this.t()!, this.s()!, this.d()!).subscribe({
      next: (response) => {
        this.datosValidados.set(response);
      },
      error: (error) => {
        if (error.error && typeof error.error.hceValida !== 'undefined') {
          this.datosValidados.set(error.error);
        } else {
          this.datosValidados.set({
            hceValida: false,
            resultadoValidacion: 'No se pudo validar el documento. Por favor, intente nuevamente.',
            numeroDocumento: this.d()
          });
        }
      }
    });
  }
}