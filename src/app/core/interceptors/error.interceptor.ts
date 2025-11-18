import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';

/**
 * Interceptor pour gérer les erreurs HTTP globalement
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const notificationService = inject(NotificationService);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Une erreur est survenue';

      if (error.error instanceof ErrorEvent) {
        // Erreur côté client
        errorMessage = `Erreur: ${error.error.message}`;
      } else {
        // Erreur côté serveur
        switch (error.status) {
          case 401:
            // Non autorisé - Token expiré ou invalide
            errorMessage = 'Session expirée. Veuillez vous reconnecter.';
            authService.logout();
            break;
          case 403:
            // Accès interdit
            errorMessage = "Vous n'avez pas les permissions nécessaires.";
            break;
          case 404:
            errorMessage = 'Ressource non trouvée.';
            break;
          case 409:
            errorMessage = error.error?.message || 'Conflit de données.';
            break;
          case 422:
            errorMessage = error.error?.message || 'Données invalides.';
            break;
          case 500:
            errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
            break;
          default:
            errorMessage = error.error?.message || `Erreur ${error.status}: ${error.statusText}`;
        }
      }

      // Affichage de la notification d'erreur
      notificationService.error(errorMessage);

      return throwError(() => error);
    })
  );
};
