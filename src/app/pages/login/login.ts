import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService, User } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],               
  templateUrl: './login.html',
  styleUrls: ['./login.css']  
})
export class Login {
  email = '';
  password = '';
  error = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.http
      .get<User[]>('http://localhost:3001/users', { params: { email: this.email } })
      .subscribe({
        next: (users) => {
          const user = users[0];
          if (user && user.password === this.password) {
            this.auth.login(user);
            this.router.navigate(['/phones']);
          } else {
            this.error = 'Email ou mot de passe incorrect';
          }
        },
        error: () => (this.error = 'Erreur lors de la connexion')
      });
  }
}

