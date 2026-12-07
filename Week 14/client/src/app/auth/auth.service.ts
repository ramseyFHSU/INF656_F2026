import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  status: 'success';
  message: string;
  data: { user: AuthUser };
}

interface SignOutResponse {
  status: 'success';
  message: string;
}

const AUTH_API_URL = '/api/v1/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly currentUser = signal<AuthUser | null>(null);

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(AUTH_API_URL + '/register', request, { withCredentials: true })
      .pipe(tap((response) => this.currentUser.set(response.data.user)));
  }

  signIn(request: SignInRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(AUTH_API_URL + '/sign-in', request, { withCredentials: true })
      .pipe(tap((response) => this.currentUser.set(response.data.user)));
  }

  signOut(): Observable<SignOutResponse> {
    return this.http
      .post<SignOutResponse>(AUTH_API_URL + '/sign-out', {}, { withCredentials: true })
      .pipe(tap(() => this.currentUser.set(null)));
  }

  getCurrentUser(): Observable<AuthResponse> {
    return this.http
      .get<AuthResponse>(AUTH_API_URL + '/me', { withCredentials: true })
      .pipe(tap((response) => this.currentUser.set(response.data.user)));
  }

  clearCurrentUser(): void {
    this.currentUser.set(null);
  }
}
