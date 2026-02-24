import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { MenuModule } from 'primeng/menu';
import { SidebarService } from '../../services/sidebarService';
import { Auth } from '../../../feature/auth/iniciar-sesion/services/auth';

@Component({
  selector: 'app-dashboard-header',
  imports: [AvatarModule, MenuModule],
  templateUrl: './dashboard-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHeader { 
  visibleProfile = signal<boolean>(false);
  userItems: {label: string, icon: string, command?: () => void}[] = [
    { label: 'Cerrar sesión', icon: 'pi pi-sign-out',}
  ]

  constructor(private readonly sidebarService: SidebarService, private readonly authService: Auth){}

  //metodo para abrir o cerrar el sidebar
  toggleSidebar(): void {    
    this.sidebarService.toggle();
  }


  toggleProfile(): void {
    this.visibleProfile.update(v => !v);
  }

  cerrarSesion(): void {
    this.authService.cerrarSesion();
    this.visibleProfile.set(false);
  }
  //computed para obtener el nombre del usuario
  nombreUsuario = computed(() =>
    this.authService.perfilUsuario()
  )
}
