import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  form: any;
  loading: boolean = false;

  constructor(private fb: FormBuilder, private auth: Auth, private route: Router) {}

  ngOnInit() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }
  onSubmit() {
    if (this.form.valid) {
      this.loading = true;
      const { email, password } = this.form.value;
      this.auth.login(email!, password!).subscribe({
        next: (token) => {
          console.log('Logged in! Token:', token);
          this.loading = false;
          this.route.navigate(['/product']);
        },
        error: (err) => {
          console.error('Login failed:', err);
          this.loading = false;
        },
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
