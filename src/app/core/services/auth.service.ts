import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import {
  User,
  LoginRequest,
  AuthResponse,
  PatientRegistration,
  PractitionerRegistration
} from '../models';
import { StorageService } from './storage.service';
import { environment } from '../../../environments/environment';

/**
 * Service de gestion de l'authentification
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = `${environment.apiUrl}/auth`;
  private currentUserSubject!: BehaviorSubject<User | null>;
  public currentUser$!: Observable<User | null>;

  constructor(
    private http: HttpClient,
    private storageService: StorageService,
    private router: Router
  ) {
    // Initialisation après que storageService soit injecté
    this.currentUserSubject = new BehaviorSubject<User | null>(this.storageService.getUser());
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  /**
   * Récupère l'utilisateur courant
   */
  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Vérifie si l'utilisateur est authentifié
   */
  isAuthenticated(): boolean {
    return this.storageService.isLoggedIn() && this.currentUserValue !== null;
  }

  /**
   * Connexion d'un utilisateur
   */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credentials).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Inscription d'un patient
   */
  registerPatient(data: PatientRegistration): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register/patient`, data).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Inscription d'un praticien
   */
  registerPractitioner(data: PractitionerRegistration): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register/practitioner`, data).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Rafraîchissement du token
   */
  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.storageService.getRefreshToken();
    return this.http.post<AuthResponse>(`${this.API_URL}/refresh-token`, { refreshToken }).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Déconnexion de l'utilisateur
   */
  logout(): void {
    this.storageService.clear();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  /**
   * Traite la réponse d'authentification
   */
  private handleAuthResponse(response: AuthResponse): void {
    this.storageService.saveToken(response.token);
    this.storageService.saveRefreshToken(response.refreshToken);

    // Créer un objet User à partir de la réponse
    const user: User = {
      id: response.userId,
      email: response.email,
      role: response.role,
      phone: '' // À compléter si disponible
    };

    this.storageService.saveUser(user);
    this.currentUserSubject.next(user);
  }

  /**
   * Récupère le rôle de l'utilisateur courant
   */
  getUserRole(): string | null {
    return this.currentUserValue?.role || null;
  }

  /**
   * Vérifie si l'utilisateur a un rôle spécifique
   */
  hasRole(role: string): boolean {
    return this.getUserRole() === role;
  }
}
