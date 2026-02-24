import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { PayloadIniciarSesion } from '../../models/auth.interface';
import { environment } from '../../../../../../environments/environment';
import { ControlErrors } from '../../../../../shared/components/control-errors/control-errors';

@Component({
  selector: 'app-formulario-inicio',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule, PasswordModule, ControlErrors],
  templateUrl: './formulario-inicio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormularioInicio {
  form!: FormGroup;
  pasarFormulario = output<PayloadIniciarSesion>();
  tipoPortal = input<string>(environment.tipo_proyecto);
  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      username:['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(8)]],
      portal:[this.tipoPortal(), [Validators.required]]
    })
   }
  
  // Método para enviar el formulario
  enviarFormulario() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    this.pasarFormulario.emit(this.form.value);
   }
 }
