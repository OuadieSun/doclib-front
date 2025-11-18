import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { RegisterPatientComponent } from './register-patient/register-patient.component';
import { RegisterPractitionerComponent } from './register-practitioner/register-practitioner.component';

/**
 * Routes du module d'authentification
 */
export const AUTH_ROUTES: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    title: 'Connexion - DocLib'
  },
  {
    path: 'register',
    component: RegisterComponent,
    title: 'Inscription - DocLib'
  },
  {
    path: 'register/patient',
    component: RegisterPatientComponent,
    title: 'Inscription Patient - DocLib'
  },
  {
    path: 'register/practitioner',
    component: RegisterPractitionerComponent,
    title: 'Inscription Praticien - DocLib'
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];
