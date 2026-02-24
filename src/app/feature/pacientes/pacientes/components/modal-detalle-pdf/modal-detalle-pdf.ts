import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-modal-detalle-pdf',
  imports: [],
  templateUrl: './modal-detalle-pdf.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalDetallePdf  implements OnInit{ 
  pdfUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer){}

  ngOnInit(): void {
  }
  
}
