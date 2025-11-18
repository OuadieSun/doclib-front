import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models';

/**
 * Composant Header - Barre de navigation supérieure
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() isAuthenticated = false;
  @Input() currentUser: User | null = null;

  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }

  getDashboardLink(): string {
    if (this.currentUser?.role === 'PATIENT') {
      return '/patient/dashboard';
    } else if (this.currentUser?.role === 'PRACTITIONER') {
      return '/practitioner/dashboard';
    }
    return '/';
  }
}
