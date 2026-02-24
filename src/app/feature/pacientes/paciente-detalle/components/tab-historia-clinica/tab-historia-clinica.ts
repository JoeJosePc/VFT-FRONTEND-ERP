import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Atencione } from '../../../../../shared/models/atencion.interface';
import { TableModule } from 'primeng/table';
import { FechaTextoPipe } from '../../../../../shared/pipe/fechaTexto-pipe';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { DetalleAtencion } from "../detalle-atencion/detalle-atencion";

@Component({
  selector: 'app-tab-historia-clinica',
  imports: [DrawerModule, TableModule, FechaTextoPipe, BadgeModule, ButtonModule, DetalleAtencion],
  templateUrl: './tab-historia-clinica.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabHistoriaClinica {
  pacienteHCE = input<Atencione[]>([]);
  atencionSeleccionada = signal<Atencione | null>(null)
  visualizarDrawer = signal<boolean>(false);

  abrirDetalleHistoria(atencion: Atencione) {
    this.atencionSeleccionada.set(atencion);
    this.visualizarDrawer.set(true);
  
  }
}
