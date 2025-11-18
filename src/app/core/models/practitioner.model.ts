import { User } from './user.model';

/**
 * Modèle représentant une spécialité médicale
 */
export interface Specialty {
  id: number;
  name: string;
  icon?: string;
}

/**
 * Modèle représentant un praticien
 */
export interface Practitioner {
  id: number;
  user: User;
  firstName: string;
  lastName: string;
  specialty: Specialty;
  inpe: string;
  address: string;
  city: string;
  bio?: string;
  consultationFee: number;
  consultationDuration?: number; // en minutes
  rating: number;
  reviewCount: number;
  photoUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Données pour mettre à jour le profil praticien
 */
export interface PractitionerUpdate {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  bio?: string;
  consultationFee?: number;
  consultationDuration?: number;
}

/**
 * Paramètres de recherche de praticiens
 */
export interface PractitionerSearchParams {
  city?: string;
  specialtyId?: number;
  name?: string;
  minFee?: number;
  maxFee?: number;
  minRating?: number;
  page?: number;
  size?: number;
}

/**
 * Résultat de recherche de praticiens avec pagination
 */
export interface PractitionerSearchResult {
  content: Practitioner[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}

/**
 * Créneaux horaires d'un praticien
 */
export interface TimeSlot {
  startTime: string; // format HH:mm
  endTime: string;
  available: boolean;
}

/**
 * Disponibilité d'un praticien pour une journée
 */
export interface DayAvailability {
  date: string; // format YYYY-MM-DD
  dayOfWeek: string;
  slots: TimeSlot[];
}

/**
 * Horaires de travail récurrents
 */
export interface WorkingHours {
  dayOfWeek: number; // 1-7 (Lundi-Dimanche)
  startTime: string;
  endTime: string;
  breakStartTime?: string;
  breakEndTime?: string;
}
