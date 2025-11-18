import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { PractitionerRegistration } from '../../../core/models/user.model';
import { Specialty } from '../../../core/models/practitioner.model';

/**
 * Composant d'inscription pour les praticiens
 */
@Component({
  selector: 'app-register-practitioner',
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
    MatSelectModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './register-practitioner.component.html',
  styleUrl: './register-practitioner.component.scss'
})
export class RegisterPractitionerComponent implements OnInit {
  registerForm!: FormGroup;
  hidePassword = true;
  isLoading = false;

  // Liste des villes marocaines
  cities = [
    'Casablanca', 'Rabat', 'Fès', 'Marrakech', 'Tanger', 'Agadir',
    'Meknès', 'Oujda', 'Kenitra', 'Tétouan', 'Safi', 'Salé',
    'Mohammedia', 'El Jadida', 'Béni Mellal', 'Nador'
  ];

  // Spécialités médicales
  specialties: Specialty[] = [
    { id: 1, name: 'Médecine générale' },
    { id: 2, name: 'Dentisterie' },
    { id: 3, name: 'Cardiologie' },
    { id: 4, name: 'Dermatologie' },
    { id: 5, name: 'Pédiatrie' },
    { id: 6, name: 'Ophtalmologie' },
    { id: 7, name: 'Orthopédie' },
    { id: 8, name: 'Gynécologie' },
    { id: 9, name: 'Psychiatrie' },
    { id: 10, name: 'ORL' }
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

  private initForm(): void {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+212|0)[567]\d{8}$/)]],
      specialtyId: ['', [Validators.required]],
      licenseNumber: ['', [Validators.required, Validators.minLength(5)]],
      practiceName: ['', [Validators.required]],
      practiceAddress: ['', [Validators.required]],
      city: ['', [Validators.required]],
      bio: ['', [Validators.maxLength(500)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  private passwordMatchValidator(group: FormGroup): {[key: string]: boolean} | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  getErrorMessage(fieldName: string): string {
    const field = this.registerForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'Ce champ est requis';
    }

    if (field?.hasError('email')) {
      return 'Email invalide';
    }

    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength'].requiredLength;
      return `Minimum ${minLength} caractères requis`;
    }

    if (field?.hasError('maxlength')) {
      const maxLength = field.errors?.['maxlength'].requiredLength;
      return `Maximum ${maxLength} caractères autorisés`;
    }

    if (field?.hasError('pattern') && fieldName === 'phone') {
      return 'Format: +212XXXXXXXXX ou 0XXXXXXXXX';
    }

    if (fieldName === 'confirmPassword' && this.registerForm.hasError('passwordMismatch')) {
      return 'Les mots de passe ne correspondent pas';
    }

    return '';
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.notificationService.error('Veuillez remplir correctement tous les champs');
      return;
    }

    this.isLoading = true;
    const formValue = this.registerForm.value;

    const registrationData: PractitionerRegistration = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email,
      phone: formValue.phone,
      password: formValue.password,
      specialtyId: formValue.specialtyId,
      licenseNumber: formValue.licenseNumber,
      practiceName: formValue.practiceName,
      practiceAddress: formValue.practiceAddress,
      city: formValue.city,
      bio: formValue.bio
    };

    this.authService.registerPractitioner(registrationData).subscribe({
      next: (response) => {
        this.notificationService.success('Inscription réussie ! Bienvenue sur DocLib');
        this.router.navigate(['/practitioner/dashboard']);
      },
      error: (error) => {
        this.isLoading = false;
        // L'erreur est déjà gérée par l'intercepteur
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
