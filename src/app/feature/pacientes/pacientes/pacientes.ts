import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';
import { PacientesService } from './services/pacientesService';
import { TableModule } from 'primeng/table';
import { Paciente, RespuestaListarPacientes } from './models/pacientes.interface';
import { ButtonModule } from 'primeng/button';
import { PaginatorModule } from 'primeng/paginator';
import { IftaLabelModule } from 'primeng/iftalabel';
import { InputTextModule } from 'primeng/inputtext';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PacienteDetalleService } from '../paciente-detalle/services/pacienteDetalleService';
import { ToastService } from '../../../shared/services/toastService';
import { Catalogo } from '../../../shared/services/catalogo';
import { RespuestaCatalogoPaciente } from '../../../shared/models/catalogo.interface';
import { SelectModule } from 'primeng/select';
@Component({
  selector: 'app-pacientes',
  imports: [ReactiveFormsModule, TableModule, ButtonModule, PaginatorModule, IftaLabelModule, InputTextModule, SelectModule],
  templateUrl: './pacientes.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pacientes implements OnInit {
  pacientes = signal<Paciente[]>([]);

  totalItems = signal<number>(0);
  currentPage = signal<number>(0);
  perPage = signal<number>(5);

  form!: FormGroup;

  visibleModalPdf = signal<boolean>(false);

  catalogo = signal<RespuestaCatalogoPaciente | null>(null);
  catalogoCargado = signal<boolean>(false);
  constructor(private catalogoService: Catalogo, private readonly toastService: ToastService, private readonly router: Router, private readonly pacientesService: PacientesService, private readonly fb: FormBuilder, private readonly pacienteDetalleService: PacienteDetalleService) {
    this.form = this.fb.group({
      tdoc: [null],
      doc: [{ value: null, disabled: true }, [Validators.minLength(3)]],
      nom: [null, [Validators.minLength(3)]]
    })
  }

  ngOnInit(): void {
    if (!this.catalogoCargado()) this.cargarCatalogo();
    this.listarPacientes(this.currentPage());

    this.form.get('tdoc')?.valueChanges.subscribe(value => {
      if (value) {
        this.form.get('doc')?.enable();
      } else {
        this.form.get('doc')?.disable();
        this.form.get('doc')?.setValue(null);
      }
    });
  }

  private cargarCatalogo() {
    this.catalogoService.obtenerCatalogo().subscribe({
      next: (response: RespuestaCatalogoPaciente) => {
        this.catalogo.set(response);
        this.catalogoCargado.set(true);
      },
      error: (error) => {
        this.toastService.error('Error', 'Hubo un error al cargar las opciones de filtro');
      }
    })
  }

  private listarPacientes(currentPage: number, tdoc?: string, documento?: string, nombre?: string) {
    this.pacientesService.obtenerPacientes(currentPage, tdoc, documento, nombre)
      .subscribe({
        next: (response: RespuestaListarPacientes) => {
          this.pacientes.set(response.content);
          this.totalItems.set(response.totalElements);
          this.perPage.set(response.size);
          this.currentPage.set(response.page + 1);
        },
        error: (error) => {
          this.toastService.error('Error', 'Hubo un problema para cargar la información');
        }
      })
  }

  filtrar() {
    const { tdoc, doc, nom } = this.form.getRawValue();
    this.listarPacientes(0, tdoc, doc, nom);
  }

  limpiarFiltro() {
    this.form.reset();
    this.form.get('doc')?.disable();
    this.listarPacientes(0);
  }

  detallePaciente(idPaciente: number) {
    this.router.navigate(['/dashboard/paciente', idPaciente]);
  }

  detallePacientePDF(paciente: Paciente) {

    this.pacienteDetalleService.obtenerPacientePdfHCE(paciente.id).subscribe({
      next: (response) => {
        const blob = response.body;

        let filename = 'HCE_' + paciente.numeroDocumento;
        const contentDisposition = response.headers.get('Content-Disposition');

        if (contentDisposition) {
          const matches = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(contentDisposition);
          if (matches != null && matches[1]) {
            filename = matches[1].replace(/['"]/g, '');
            // Decodificar si viene en UTF-8
            filename = decodeURIComponent(filename);
          }
        }


        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      },
      error: (error) => {
        this.toastService.error('Error', 'Hubo un problema para cargar la información');
      }
    });
  }

  onPageChange(event: any) {
    this.currentPage.set(event.page + 1);
    this.listarPacientes(event.page);
  }

  first = computed(() => {
    return (this.currentPage() - 1) * this.perPage();
  })

}
