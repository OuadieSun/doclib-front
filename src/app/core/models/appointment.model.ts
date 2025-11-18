import { Patient } from './patient.model';
import { Practitioner } from './practitioner.model';

/**
 * Statuts possibles d'un rendez-vous
 */
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

/**
 * Modèle représentant un rendez-vous
 */
export interface Appointment {
  id: number;
  patient: Patient;
  practitioner: Practitioner;
  date: Date;
  time: string; // format HH:mm
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Données pour créer un rendez-vous
 */
export interface AppointmentCreate {
  practitionerId: number;
  date: string; // format YYYY-MM-DD
  time: string; // format HH:mm
  reason: string;
}

/**
 * Données pour mettre à jour le statut d'un rendez-vous
 */
export interface AppointmentStatusUpdate {
  status: AppointmentStatus;
  notes?: string;
}

/**
 * Statistiques des rendez-vous (pour dashboard praticien)
 */
export interface AppointmentStats {
  todayCount: number;
  weekCount: number;
  monthCount: number;
  pendingCount: number;
  occupancyRate: number;
}

/**
 * Filtres pour la liste des rendez-vous
 */
export interface AppointmentFilter {
  status?: AppointmentStatus;
  startDate?: string;
  endDate?: string;
  patientId?: number;
  practitionerId?: number;
}
