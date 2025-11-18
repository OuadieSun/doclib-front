/**
 * Modèle représentant un utilisateur de la plateforme
 */
export interface User {
  id: number;
  email: string;
  role: UserRole;
  phone: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Rôles disponibles dans l'application
 */
export type UserRole = 'PATIENT' | 'PRACTITIONER' | 'ADMIN';

/**
 * Données de connexion
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Réponse d'authentification
 */
export interface AuthResponse {
  token: string;
  refreshToken: string;
  userId: number;
  email: string;
  role: UserRole;
  profileId: number | null;
  type: string | null;
}

/**
 * Données d'inscription patient
 */
export interface PatientRegistration {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  city: string;
}

/**
 * Données d'inscription praticien
 */
export interface PractitionerRegistration {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  specialtyId: number;
  licenseNumber: string;
  practiceName: string;
  practiceAddress: string;
  city: string;
  bio?: string;
}
