import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Atencione } from '../../../../../shared/models/atencion.interface';
import { FechaTextoPipe } from '../../../../../shared/pipe/fechaTexto-pipe';
import { SafeHtmlPipe } from '../../../../../shared/pipe/safe-html.pipe';
import { AccordionModule } from 'primeng/accordion';

@Component({
  selector: 'app-detalle-atencion',
  imports: [FechaTextoPipe, SafeHtmlPipe,AccordionModule],
  templateUrl: './detalle-atencion.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetalleAtencion {
    atencionSeleccionada = input<Atencione | null>(null)

 }
