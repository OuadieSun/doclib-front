import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../core/services/auth.service';

/**
 * Composant de la page d'accueil
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  constructor(public authService: AuthService) {}
  specialties = [
    { name: 'Médecin généraliste', icon: 'medication', route: '/search?specialty=1' },
    { name: 'Dentiste', icon: 'sentiment_satisfied', route: '/search?specialty=2' },
    { name: 'Cardiologue', icon: 'favorite', route: '/search?specialty=3' },
    { name: 'Dermatologue', icon: 'face', route: '/search?specialty=4' },
    { name: 'Pédiatre', icon: 'child_care', route: '/search?specialty=5' },
    { name: 'Gynécologue', icon: 'pregnant_woman', route: '/search?specialty=6' },
    { name: 'Ophtalmologue', icon: 'visibility', route: '/search?specialty=7' },
    { name: 'ORL', icon: 'hearing', route: '/search?specialty=8' },
    { name: 'Kinésithérapeute', icon: 'accessibility_new', route: '/search?specialty=11' }
  ];

  steps = [
    {
      number: '1',
      title: 'Recherchez un praticien',
      description: 'Trouvez le professionnel de santé adapté à vos besoins',
      icon: 'search'
    },
    {
      number: '2',
      title: 'Choisissez un créneau',
      description: 'Sélectionnez la date et l\'heure qui vous conviennent',
      icon: 'event'
    },
    {
      number: '3',
      title: 'Confirmez votre RDV',
      description: 'Recevez une confirmation instantanée',
      icon: 'check_circle'
    }
  ];

  testimonials = [
    {
      name: 'Fatima Z.',
      city: 'Casablanca',
      text: 'Très pratique ! J\'ai pu prendre rendez-vous en quelques clics.',
      rating: 5
    },
    {
      name: 'Ahmed M.',
      city: 'Rabat',
      text: 'Interface simple et efficace. Je recommande vivement.',
      rating: 5
    },
    {
      name: 'Samira K.',
      city: 'Marrakech',
      text: 'Enfin une solution moderne pour prendre RDV avec mon médecin !',
      rating: 5
    }
  ];
}
