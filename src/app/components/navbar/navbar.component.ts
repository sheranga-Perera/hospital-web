import { Component, signal, inject, HostListener, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStatusComponent } from '../auth-status/auth-status.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnDestroy {
  private readonly router = inject(Router);

  menuOpen = signal(false);
  private documentClickListener?: () => void;

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
    if (this.menuOpen()) {
      this.addDocumentClickListener();
    } else {
      this.removeDocumentClickListener();
    }
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.removeDocumentClickListener();
  }

  private addDocumentClickListener(): void {
    this.documentClickListener = () => this.closeMenu();
    document.addEventListener('click', this.documentClickListener);
  }

  private removeDocumentClickListener(): void {
    if (this.documentClickListener) {
      document.removeEventListener('click', this.documentClickListener);
      this.documentClickListener = undefined;
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.closeMenu();
    this.router.navigateByUrl('/login');
  }

  ngOnDestroy(): void {
    this.removeDocumentClickListener();
  }
}
