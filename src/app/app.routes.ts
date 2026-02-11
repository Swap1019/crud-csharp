import { Routes } from '@angular/router';
import { provideRouter } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/logout',
    loadComponent: () =>
      import('./auth/logout/logout.component').then(m => m.LogoutComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: '',
    loadComponent: () =>
      import('./todo/home/home.component').then(m => m.HomeComponent),
    canActivate: [AuthGuard]
  },
];

export const appRouting = provideRouter(routes);
