import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard } from './features/user/auth.guard';
import { UserComponent } from './features/user/user';

export const routes: Routes = [
  {
    path: 'login',
    component: UserComponent,
    title: 'Anmelden | Trading Portal'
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
