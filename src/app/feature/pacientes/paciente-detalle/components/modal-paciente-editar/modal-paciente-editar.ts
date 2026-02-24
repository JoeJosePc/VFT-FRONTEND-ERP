import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IftaLabelModule } from 'primeng/iftalabel';
import { InputTextModule } from 'primeng/inputtext';
import { RespuestaDetallePaciente } from '../../models/paciente-detalle.interface';
import { SelectModule } from 'primeng/select';
import { RespuestaCatalogoPaciente } from '../../../../../shared/models/catalogo.interface';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'app-modal-paciente-editar',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule, IftaLabelModule, SelectModule, DatePickerModule],
  templateUrl: './modal-paciente-editar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalPacienteEditar {
  form!: FormGroup;

  paciente = input<RespuestaDetallePaciente | null>(null)

  catalogo = input.required<RespuestaCatalogoPaciente | null>();

  maxDate: Date = new Date();

  editarPaciente = output<RespuestaDetallePaciente>();

  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      pacienteId: [null, [Validators.required]],
      pacienteVersion: [null, [Validators.required]],
      historialVersion: [null, [Validators.required]],
      documentTypeCode: [null, [Validators.required]],
      numeroDocumento: [null, [Validators.required]],
      nombres: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      apellidos: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      genderCode: [null, [Validators.required]],
      fechaNacimiento: [null,],
      telefono: [null, [Validators.minLength(9)]],
      email: [null, [Validators.email]],
      occupationId: [null, [Validators.required]],
      direccion: [null],
      distrito: [null],
      distritoTrabajo: [null],
      naturalDe: [null],
      alergias: [null],
      antecedentesMedicos: [null],
      cirugiasPrevias: [null],
      medicamentosActuales: [null]
    });

    effect(() => {
      const pacienteActual = this.paciente();
      const catalogoActual = this.catalogo();

      if (!pacienteActual || !catalogoActual) return;

      const genderCode = catalogoActual.tiposGenero?.find(
        g => g.label === pacienteActual.gender
      )?.code;

      const documentTypeCode = pacienteActual.documentTypeCode;
      const occupationId = pacienteActual.occupationId?.toString();

      const fechaNacimiento = pacienteActual.fechaNacimiento
        ? new Date(pacienteActual.fechaNacimiento)
        : null;

      this.form.patchValue({
        pacienteId: pacienteActual.id,
        pacienteVersion: pacienteActual.pacienteVersion,
        historialVersion: pacienteActual.historial.version,
        documentTypeCode: documentTypeCode,
        numeroDocumento: pacienteActual.numeroDocumento,
        nombres: pacienteActual.nombres,
        apellidos: pacienteActual.apellidos,
        genderCode: genderCode,
        fechaNacimiento: fechaNacimiento,
        telefono: pacienteActual.telefono,
        email: pacienteActual.email,
        occupationId: occupationId,
        direccion: pacienteActual.direccion,
        distrito: pacienteActual.distrito,
        distritoTrabajo: pacienteActual.distritoTrabajo,
        naturalDe: pacienteActual.naturalDe,
        alergias: pacienteActual.historial.alergias,
        antecedentesMedicos: pacienteActual.historial.antecedentesMedicos,
        cirugiasPrevias: pacienteActual.historial.cirugiasPrevias,
        medicamentosActuales: pacienteActual.historial.medicamentosActuales,
      });
    })
  }

  enviarFormulario(){
    this.editarPaciente.emit(this.form.getRawValue())
  }
}
