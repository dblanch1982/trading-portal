import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

    private readonly formBuilder = inject(FormBuilder);
    private readonly router = inject(Router);

    readonly registerForm = this.formBuilder.nonNullable.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[A-Za-zÄÖÜäöüß\s-]+$/)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[A-Za-z]+$/)]],
      dateOfBirth: ['', [Validators.required, Validators.pattern(/^\d{2}\.\d{2}\.\d{4}$/)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]]  
    });

     error = '';

       register(): void {
          if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
          }
          
          this.error = '';
          void this.router.navigate(['/']);
        }
}
