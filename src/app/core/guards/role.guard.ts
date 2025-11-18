import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard pour protéger les routes selon le rôle de l'utilisateur
 */
export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      router.navigate(['/auth/login']);
      return false;
    }

    const userRole = authService.getUserRole();

    if (userRole && allowedRoles.includes(userRole)) {
      return true;
    }

    // Redirection selon le rôle
    if (userRole === 'PATIENT') {
      router.navigate(['/patient/dashboard']);
    } else if (userRole === 'PRACTITIONER') {
      router.navigate(['/practitioner/dashboard']);
    } else {
      router.navigate(['/']);
    }

    return false;
  };
};
