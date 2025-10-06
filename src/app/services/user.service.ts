import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../tokens/api-base-url.token';

export interface RegisterPayload {
  username: string;
  password: string;
  role: 'COMPANY' | 'INDIVIDUAL';
  identifierType: 'EMAIL' | 'PHONE';
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = inject(API_BASE_URL);

  register(request: RegisterPayload): Observable<AuthResponse> {
    const url = `${this.apiBaseUrl}/auth/register`;
    return this.http.post<AuthResponse>(url, request);
  }

  login(request: LoginPayload): Observable<AuthResponse> {
    const url = `${this.apiBaseUrl}/auth/login`;
    return this.http.post<AuthResponse>(url, request);
  }
} 
