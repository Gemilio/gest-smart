import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';  
import { PhoneService } from '../../services/phone.service';
import { Phone } from '../../models/phone.model';

@Component({
  selector: 'app-phone-add',     
  imports: [FormsModule],  
  templateUrl: './phone-add.html',
  styleUrls: ['./phone-add.css'] 
})
export class PhoneAdd {
  phone: Partial<Phone> = {
    nom: '',
    marque: '',
    description: '',
    prix: 0,
    photo: '',
    ram: '',
    rom: '',
    ecran: '',
    couleurs: []
  };

  couleursText = '';

  constructor(private phoneService: PhoneService, private router: Router) {}

  onSubmit() {
    const newPhone: Phone = {
      ...(this.phone as Phone),
      prix: Number(this.phone.prix),
      couleurs: this.couleursText.split(',').map(c => c.trim())
    };

    this.phoneService.add(newPhone).subscribe(() => this.router.navigate(['/phones']));
  }
}

