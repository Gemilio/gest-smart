import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';       
import { Router, RouterModule } from '@angular/router';     
import { PhoneService } from '../../services/phone.service';
import { Phone } from '../../models/phone.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule, DecimalPipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  providers: [DecimalPipe]      
})
export class Home {
  phones: Phone[] = [];

  constructor(
    private phoneService: PhoneService,
    public auth: AuthService,
    private router: Router 
  ) {}

  ngOnInit() {
    this.loadPhones();
  }

  loadPhones() {
    this.phoneService.getAll().subscribe({
      next: (data) => (this.phones = data),
      error: (err) => console.error('Erreur lors du chargement', err)
    });
  }

  handleDelete(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce téléphone ?')) {
      this.phoneService.delete(id).subscribe(() => {
        this.phones = this.phones.filter(p => p.id !== id);
      });
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['']);
  }
}

