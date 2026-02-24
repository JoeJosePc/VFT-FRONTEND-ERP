import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PacienteDetalleService } from './services/pacienteDetalleService';
import { RespuestaDetalleHC, RespuestaDetallePaciente } from './models/paciente-detalle.interface';
import { EdadPipe } from '../../../shared/pipe/edad-pipe';
import { TabsModule } from 'primeng/tabs';
import { Atencione } from '../../../shared/models/atencion.interface';
import { TabHistoriaClinica } from "./components/tab-historia-clinica/tab-historia-clinica";
import { PaginatorModule } from 'primeng/paginator';
import { DrawerModule } from 'primeng/drawer';
import { ModalPacienteEditar } from './components/modal-paciente-editar/modal-paciente-editar';
import { Catalogo } from '../../../shared/services/catalogo';
import { RespuestaCatalogoPaciente } from '../../../shared/models/catalogo.interface';
import { ToastService } from '../../../shared/services/toastService';

@Component({
  selector: 'app-paciente-detalle',
  imports: [ModalPacienteEditar, PaginatorModule, TabsModule, EdadPipe, TabHistoriaClinica, DrawerModule],
  templateUrl: './paciente-detalle.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PacienteDetalle implements OnInit {
  private idPaciente = signal<string | null>(null);
  paciente = signal<RespuestaDetallePaciente | null>(null);

  pacienteHCE = signal<Atencione[]>([]);

  totalItems = signal<number>(0);
  currentPage = signal<number>(0);
  perPage = signal<number>(10);

  visibleDrawerEditPaciente = signal<boolean>(false);

  catalogo = signal<RespuestaCatalogoPaciente | null>(null);
  catalogoCargado = signal<boolean>(false);

  constructor(private readonly route: ActivatedRoute, private readonly router: Router, private readonly detallePacienteService: PacienteDetalleService, private readonly catalogoService: Catalogo, private readonly toastService: ToastService) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id == null) {
      this.router.navigate(['/dashboard/pacientes']);
    }
    this.idPaciente.set(id);
  }

  ngOnInit(): void {
    this.detallePaciente(this.idPaciente());
    this.detallePacienteHCE(this.idPaciente());
  }


  private detallePaciente(id: string | null) {
    this.detallePacienteService.obtenerPacienteDetalle(id).subscribe({
      next: (response: RespuestaDetallePaciente) => {
        this.paciente.set(response);
      },
      error: (error) => {
        this.toastService.error('Error','Ha ocurrido un error al obtener la información del paciente');
      }
    })
  }

  private detallePacienteHCE(id: string | null) {
    this.detallePacienteService.obtenerPacienteHCE(id).subscribe({
      next: (response: RespuestaDetalleHC) => {
        this.pacienteHCE.set(response.dataPaciente.atenciones);
        this.totalItems.set(response.totalElements);
        this.perPage.set(response.size);
        this.currentPage.set(response.page + 1);
      },
      error: (error) => {
        this.toastService.error('Error','Ha ocurrido un error al obtener el HCE del paciente');

      }
    })
  }

  abrirDrawerEditarPaciente() {
    if (this.catalogoCargado() == false) this.cargarCatalogoOpciones();
    this.visibleDrawerEditPaciente.set(true);
  }

  onPageChange(event: any) {
    this.currentPage.set(event.page + 1);
    //this.listarPacientes(event.page);
  }

  cargarCatalogoOpciones() {
    this.catalogoService.obtenerCatalogo().subscribe({
      next: (response: RespuestaCatalogoPaciente) => {
        this.catalogo.set(response);
        this.catalogoCargado.set(true);
      },
      error: (error) => {
        this.toastService.error('Error','Ha ocurrido un error al obtener las opciones catalogadas');

      }
    })
  }

  editarUsuario(event: RespuestaDetallePaciente) {
    this.detallePacienteService.editarUsuario(this.paciente()?.id!, event).subscribe({
      next: (response) => {
        this.visibleDrawerEditPaciente.set(false);
        this.toastService.success('Exito','Se ha editado la informacion  del paciente correctamente');
        this.detallePaciente(this.idPaciente());
      },
      error: (error) => {
        this.toastService.error('Error','Ha ocurrido un error al editar el usuario');

      }
    })
  }

  first = computed(() => {
    return (this.currentPage() - 1) * this.perPage();
  })
}
