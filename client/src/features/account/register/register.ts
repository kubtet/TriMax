import { Component, inject, signal } from '@angular/core';
import { AccountService } from '../../../core/services/account.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { Router } from '@angular/router';
import { RegisterData } from '../../../core/models/user.model';
import { form, FormField } from '@angular/forms/signals';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [MatCard, MatFormField, MatLabel, MatInput, FormField, MatButton],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private accountService = inject(AccountService);
  private snackbar = inject(SnackbarService);
  private router = inject(Router);
  private registerModel = signal<RegisterData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  protected loading = signal(false);
  protected validationErrors = signal<string[]>([]);

  protected registerForm = form(this.registerModel);

  onSubmit(event: Event) {
    event.preventDefault();
    this.loading.set(true);
    this.accountService.register(this.registerModel()).subscribe({
      next: () => {
        this.snackbar.success('Registration successful - you can now login!');
        void this.router.navigateByUrl('/account/login');
      },
      error: (error) => {
        if (Array.isArray(error)) this.validationErrors.set(error);
        this.loading.set(false);
      },
    });
  }
}
