import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent {
  private readonly authService = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  error = '';

  login(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const credentials = this.loginForm.getRawValue();
    if (!this.authService.login(credentials)) {
      this.error = 'Ungültige Zugangsdaten. Verwende admin/admin.';
      return;
    }

    this.error = '';
    void this.router.navigate(['/']);
  }
}
