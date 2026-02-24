
import { ChangeDetectionStrategy, Component, effect, inject, OnDestroy, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavegacionRutas } from '../../constants/rutas';
import { Subscription } from 'rxjs';
import { SidebarService } from '../../services/sidebarService';

@Component({
  selector: 'app-dashboard-sidebar',
  imports: [RouterModule],
  templateUrl: './dashboard-sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSidebar   {
  navItems = NavegacionRutas;
  
  private sidebarService = inject(SidebarService);

  isOpen = this.sidebarService.isOpen;

  closeOnMobile(): void {    
    this.sidebarService.close();
  }
 }
