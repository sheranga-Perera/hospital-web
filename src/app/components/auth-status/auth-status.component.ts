import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-auth-status',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './auth-status.component.html',
  styleUrl: './auth-status.component.scss'
})
export class AuthStatusComponent {
  private readonly router = inject(Router);

  get token(): string | null {
    return localStorage.getItem('auth_token');
  }

  get isLoggedIn(): boolean {
    return !!this.token;
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.router.navigateByUrl('/login');
  }
}


