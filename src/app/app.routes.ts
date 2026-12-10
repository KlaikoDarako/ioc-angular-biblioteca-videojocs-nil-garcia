import { Routes } from '@angular/router';

/*
import { authGuard } from './guards/auth.guard';
*/

export const routes: Routes = [
  { path: '', redirectTo: 'cataleg', pathMatch: 'full' },
  {
    path: 'cataleg',
    loadComponent: () => import('./pages/cataleg-page/cataleg-page.component').then((m) => m.CatalegPageComponent),
    data: { breadcrumb: 'Catàleg' },
  },
  {
    path: 'elements/:id',
    loadComponent: () => import('./pages/detall-page/detall-page.component').then((m) => m.DetallPageComponent),
    data: { breadcrumb: 'Detall' },
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login-page/login-page.component').then((m) => m.LoginPageComponent),
    data: { breadcrumb: 'Inici de sessió' },
  },
  {
    path: 'estadistiques',
    loadComponent: () => import('./pages/estadistiques-page/estadistiques-page.component').then((m) => m.EstadistiquesPageComponent),
    data: { breadcrumb: 'Estadístiques' },
  },

  /*
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    data: { breadcrumb: 'Administració' },
  },
  */

  { path: '**', redirectTo: 'cataleg' },
];