import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly form = this.formBuilder.group({
    username: this.formBuilder.control('', { validators: [Validators.required] }),
    password: this.formBuilder.control('', { validators: [Validators.required] })
  });

  isSubmitting = false;
  submitError: string | null = null;

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();
    if (!username || !password) {
      return;
    }

    this.isSubmitting = true;
    this.submitError = null;

    const redirect = this.route.snapshot.queryParamMap.get('redirect') || '/profile';

    this.userService.login({ username: username.trim(), password })
      .subscribe({
        next: (res) => {
          localStorage.setItem('auth_token', res.token);
          this.isSubmitting = false;
          this.router.navigateByUrl(redirect);
        },
        error: (err) => {
          this.submitError = err?.error?.message || 'Login failed. Please try again.';
          this.isSubmitting = false;
        }
      });
  }
}
