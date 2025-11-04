import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  form: any;
  loading: boolean = false;
  constructor(private fb: FormBuilder, private auth: Auth,private router:Router) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }
  onSubmit() {
    console.log(this.form.valid);

    if (this.form.valid) {
      const { name, email, password } = this.form.value;
      this.auth.register({ name, email, password, avatar: 'https://i.imgur.com/yhW6Yw1.jpg' }).subscribe({ next: (user) => {console.log(user),this.router.navigate(['/login'])}, error: (err) => console.log(err) });
    }else{
      this.form.markAllAsTouched();
    }
  }
}
