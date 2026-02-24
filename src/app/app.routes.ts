import { Routes } from '@angular/router';
import { guestGuard } from './core/guards/guest-guard';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'auth/login' },
    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadComponent: () => import('./layout/dashboard-layout/dashboard-layout').then(m => m.DashboardLayout),
        children: [
            {
                path: 'pacientes',
                loadComponent: () => import('./feature/pacientes/pacientes/pacientes').then(m => m.Pacientes)
            },
            {
                path: 'paciente/:id',
                loadComponent: () => import('./feature/pacientes/paciente-detalle/paciente-detalle').then(m => m.PacienteDetalle)
            }
        ]
    },
    {
        path: 'auth',
        canMatch: [guestGuard],
        loadComponent: () => import('./layout/auth-layout/auth-layout').then(m => m.AuthLayout),
        children: [
            {
                path: 'login',
                loadComponent: () => import('./feature/auth/iniciar-sesion/iniciar-sesion').then(m => m.IniciarSesion)
            },
              {
                path: 'verificar-documento',
                loadComponent: () => import('./feature/verificar-documento/verificar-documento').then(m => m.VerificarDocumento)
            }
        ]
    },


];
