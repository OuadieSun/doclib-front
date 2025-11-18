import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

/**
 * Composant d'inscription patient
 */
@Component({
  selector: 'app-register-patient',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatAutocompleteModule
  ],
  templateUrl: './register-patient.component.html',
  styleUrl: './register-patient.component.scss'
})
export class RegisterPatientComponent implements OnInit {
  registerForm!: FormGroup;
  loading = false;
  hidePassword = true;
  maxDate = new Date(); // Date maximale = aujourd'hui

  cities = [
    'Casablanca', 'Rabat', 'Fès', 'Marrakech', 'Tanger',
    'Agadir', 'Meknès', 'Oujda', 'Kenitra', 'Tétouan',
    'Safi', 'El Jadida', 'Nador', 'Khouribga', 'Beni Mellal'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialise le formulaire d'inscription
   */
  private initForm(): void {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+212|0)[567]\d{8}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      dateOfBirth: ['', [Validators.required]],
      city: ['', [Validators.required]]
    });
  }

  /**
   * Soumet le formulaire d'inscription
   */
  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.markFormGroupTouched(this.registerForm);
      return;
    }

    this.loading = true;
    const formData = this.registerForm.value;

    // Formater la date de naissance
    const dateOfBirth = new Date(formData.dateOfBirth);
    const formattedData = {
      ...formData,
      dateOfBirth: dateOfBirth.toISOString().split('T')[0] // Format YYYY-MM-DD
    };

    this.authService.registerPatient(formattedData).subscribe({
      next: (response) => {
        this.notificationService.success('Inscription réussie ! Bienvenue sur DocLib.');
        this.router.navigate(['/patient/dashboard']);
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur d\'inscription:', error);
      }
    });
  }

  /**
   * Marque tous les champs du formulaire comme touchés
   */
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  /**
   * Récupère le message d'erreur pour un champ
   */
  getErrorMessage(fieldName: string): string {
    const control = this.registerForm.get(fieldName);

    if (control?.hasError('required')) {
      return 'Ce champ est requis';
    }

    if (control?.hasError('email')) {
      return 'Email invalide';
    }

    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères`;
    }

    if (control?.hasError('pattern') && fieldName === 'phone') {
      return 'Format: +212XXXXXXXXX ou 0XXXXXXXXX';
    }

    return '';
  }
}
