import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Auth } from './services/auth';
import { Router } from '@angular/router';
import { PayloadIniciarSesion } from './models/auth.interface';
import { ToastService } from '../../../shared/services/toastService';
import { FormularioInicio } from './components/formulario-inicio/formulario-inicio';

@Component({
  selector: 'app-iniciar-sesion',
  imports: [FormularioInicio],
  templateUrl: './iniciar-sesion.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IniciarSesion { 

  constructor(private readonly authService: Auth, private readonly router: Router, private readonly toastService: ToastService){}
  iniciarSesion(datos: PayloadIniciarSesion) {
    
    this.authService.iniciarSesion(datos)
    .subscribe({
      next: (response) => {
        this.authService.guardarSesion(response);
        this.router.navigate(['/dashboard/pacientes']);
      },
      error: (error) => {
        if (error.status === 401) {
          this.toastService.error('Error de autenticación', 'USUARIO O CONTRASEÑA INCORRECTOS');
        }
      }
    })
  }
}
