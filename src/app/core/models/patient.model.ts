import { User } from './user.model';

/**
 * Modèle représentant un patient
 */
export interface Patient {
  id: number;
  user: User;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  city: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Données pour mettre à jour le profil patient
 */
export interface PatientUpdate {
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  city?: string;
}
