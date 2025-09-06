import { Injectable } from '@angular/core';
import { Router } from '@angular/router'; 

// commande pour lancer le serveur : json-server --watch db.json --port 3001 

export interface User {
  id: number;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user: User | null = null;

  constructor(private router: Router) {}

  get user(): User | null {
    return this._user;
  }

  login(user: User) {
    this._user = user;
    sessionStorage.setItem('user', JSON.stringify(user));
  }

  logout() {
    this._user = null;
    sessionStorage.removeItem('user');
    this.router.navigate(['']);
  }

  loadFromStorage() {
    const stored = sessionStorage.getItem('user');
    if (stored) this._user = JSON.parse(stored);
  }

  isLoggedIn(): boolean {
    return this._user !== null;
  }
}



