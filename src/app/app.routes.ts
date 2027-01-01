import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Register } from './features/register/register';
import { ResetPassword } from './features/reset-password/reset-password';
import { authGuard } from './features/user/auth.guard';
import { UserComponent } from './features/user/user';

export const routes: Routes = [
  {
    path: 'login',
    component: UserComponent,
    title: 'Anmelden | Trading Portal'
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'reset-password',
    component: ResetPassword,
    title: 'Passwort zurücksetzen | Trading Portal'
  },
  {
    path: '',
    component: Dashboard,
    canActivate: [authGuard],
    title: 'Übersicht | Trading Portal'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
