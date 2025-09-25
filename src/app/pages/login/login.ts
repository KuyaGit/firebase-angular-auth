import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../auth/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit{
  private formBuild = inject(FormBuilder);
  private router = inject(Router);
  public loginForm!: FormGroup;
  
  private authService = inject(AuthService);

  ngOnInit() {
    this.loginForm = this.formBuild.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  public onSubmit() {
    const rawForm = this.loginForm.getRawValue();
    this.authService.login(rawForm.email, rawForm.password).subscribe( {
     next: () => {
        this.authService.setLogin(true);
        this.router.navigate(['/home']);
     },
     error: (err) => {
       alert('Login failed');
     }
    });
  }
}