import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { UserService } from '../../services/user.service';
import type { RegisterPayload } from '../../services/user.service';
import { Router } from '@angular/router';

function passwordsMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value ?? '';
  const confirmPassword = control.get('confirmPassword')?.value ?? '';
  return password && confirmPassword && password !== confirmPassword ? { passwordsDontMatch: true } : null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  step = 1;

  readonly form = this.formBuilder.group({
    identifierType: this.formBuilder.control<'EMAIL' | 'PHONE'>('EMAIL', { validators: [Validators.required] }),
    identifier: this.formBuilder.control('', { validators: [Validators.required] }),
    password: this.formBuilder.control('', { validators: [Validators.required, Validators.minLength(8)] }),
    confirmPassword: this.formBuilder.control('', { validators: [Validators.required] }),
    role: this.formBuilder.control<RegisterPayload['role']>('INDIVIDUAL', { validators: [Validators.required] }),
    acceptTerms: this.formBuilder.control(false, { validators: [Validators.requiredTrue] })
  }, { validators: [passwordsMatchValidator] });

  isSubmitting = false;
  submitError: string | null = null;
  submitSuccess = false;
  constructor() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    const phonePattern = /^\+?[0-9]{8,15}$/;

    // Update identifier validators when type changes
    this.form.get('identifierType')!.valueChanges.subscribe((type) => {
      const ctrl = this.form.get('identifier');
      if (!ctrl) return;
      if (type === 'EMAIL') {
        ctrl.setValidators([Validators.required, Validators.pattern(emailPattern)]);
      } else {
        ctrl.setValidators([Validators.required, Validators.pattern(phonePattern)]);
      }
      ctrl.updateValueAndValidity();
    });

    // Initialize validators for default type
    this.form.get('identifierType')!.updateValueAndValidity({ onlySelf: true, emitEvent: true });
  }

  get passwordsDontMatch(): boolean {
    return this.form.hasError('passwordsDontMatch') && (this.form.get('confirmPassword')?.touched ?? false);
  }

  nextStep(): void {
    const roleCtrl = this.form.get('role');
    roleCtrl?.markAsTouched();
    if (roleCtrl?.invalid) {
      return;
    }
    this.step = 2;
  }

  previousStep(): void {
    this.step = 1;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { identifier, password, role, identifierType } = this.form.getRawValue();
    if (!identifier || !password || !role || !identifierType) {
      return;
    }

    const payload: RegisterPayload = { username: (identifier as string).trim(), password, role, identifierType };

    this.isSubmitting = true;
    this.submitError = null;
    this.submitSuccess = false;

    this.userService.register(payload)
      .subscribe({
        next: () => {
          this.submitSuccess = true;
          this.isSubmitting = false;
          this.form.reset();
          this.router.navigateByUrl('/login');
        },
        error: (err) => {
          this.submitError = err?.error?.message || 'Registration failed. Please try again.';
          this.isSubmitting = false;
        }
      });
  }
} 
