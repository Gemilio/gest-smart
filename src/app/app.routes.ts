import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { PhoneInfo } from './pages/phone-info/phone-info';
import { PhoneAdd } from './pages/phone-add/phone-add';
import { PhoneEdit } from './pages/phone-edit/phone-edit';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'phones', component: Home, canActivate: [AuthGuard] },
  { path: 'phone/info/:id', component: PhoneInfo, canActivate: [AuthGuard] },
  { path: 'phone/add', component: PhoneAdd, canActivate: [AuthGuard] },
  { path: 'phones/edit/:id', component: PhoneEdit, canActivate: [AuthGuard] }
];
