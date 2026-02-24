import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, OnInit, output } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SelectModule } from 'primeng/select'; 
@Component({
  selector: 'app-modal-detalle-pdf',
  imports: [SelectModule, CommonModule],
  templateUrl: './modal-detalle-pdf.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalDetallePdf implements OnInit {
  visualizarHcePDF = output<void>();
  pdfUrl = input<string | null>();

  safePdfUrl = computed<SafeResourceUrl>(() => {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfUrl()!);
  });
 estados = [
  { label: 'Activo', value: 'A', color: 'green' },
  { label: 'Pendiente', value: 'P', color: 'amber' },
  { label: 'Inactivo', value: 'I', color: 'red' }
];

estadoSeleccionado!: string;
  constructor(private sanitizer: DomSanitizer){}
  ngOnInit(): void {
  }


}
