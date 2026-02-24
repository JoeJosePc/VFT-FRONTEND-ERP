import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DashboardSidebar } from '../../shared/components/dashboard-sidebar/dashboard-sidebar';
import { RouterModule } from "@angular/router";
import { DashboardHeader } from '../../shared/components/dashboard-header/dashboard-header';
@Component({
  selector: 'app-dashboard-layout',
  imports: [DashboardHeader, DashboardSidebar, RouterModule],
  templateUrl: './dashboard-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayout { }
