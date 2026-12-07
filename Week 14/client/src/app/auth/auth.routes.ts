import { Routes } from '@angular/router';
import { RegisterPage } from './pages/register-page';
import { SignInPage } from './pages/sign-in-page';
import { guestOnlyGuard } from './auth.guard';

export const authRoutes: Routes = [
  { path: 'sign-in', component: SignInPage, canActivate: [guestOnlyGuard] },
  { path: 'register', component: RegisterPage, canActivate: [guestOnlyGuard] },
];
