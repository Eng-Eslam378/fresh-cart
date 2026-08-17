import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Steps: 1 = enter email, 2 = verify code, 3 = new password
  currentStep: number = 1;
  isLoading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  // Saved email to use in step 3
  savedEmail: string = '';

  // Step 1 — Email
  emailForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  // Step 2 — Reset Code
  codeForm = new FormGroup({
    resetCode: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(6)])
  });

  // Step 3 — New Password
  passwordForm = new FormGroup({
    newPassword: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)
    ])
  });

  // Step 1: Send email
  submitEmail(): void {
    if (this.emailForm.invalid) { this.emailForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.errorMessage = '';
    const email = this.emailForm.value.email!;
    this.authService.forgotPassword(email).subscribe({
      next: (res) => {
        console.log('forgotPassword response:', res);
        this.savedEmail = email;
        this.isLoading = false;
        this.currentStep = 2;
      },
      error: (err) => {
        console.log('forgotPassword error:', err);
        this.errorMessage = err.error?.message || 'Something went wrong.';
        this.isLoading = false;
      }
    });
  }

  // Step 2: Verify code
  submitCode(): void {
    if (this.codeForm.invalid) { this.codeForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.errorMessage = '';
    const resetCode = this.codeForm.value.resetCode!;
    this.authService.verifyResetCode(resetCode).subscribe({
      next: (res) => {
        this.isLoading = false;
        // API returns a token after successful verification — save it so changeMyPassword works
        if (res.token) {
          this.authService.saveToken(res.token);
        }
        this.currentStep = 3;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Invalid or expired code.';
        this.isLoading = false;
      }
    });
  }

  // Step 3: Reset password
  submitPassword(): void {
    if (this.passwordForm.invalid) { this.passwordForm.markAllAsTouched(); return; }
    this.isLoading = true;
    this.errorMessage = '';
    const newPassword = this.passwordForm.value.newPassword!;
    this.authService.resetPassword(newPassword).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.token) {
          this.authService.saveToken(res.token);
        }
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Could not reset password.';
        this.isLoading = false;
      }
    });
  }
}
