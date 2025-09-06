import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PhoneService } from '../../services/phone.service';
import { Phone } from '../../models/phone.model';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-phone-edit',
  standalone: true, 
  imports: [FormsModule], 
  templateUrl: './phone-edit.html',
  styleUrls: ['./phone-edit.css']
})
export class PhoneEdit {
  phone: Phone = {} as Phone;
  couleursText = '';

  constructor(
    private route: ActivatedRoute,
    private phoneService: PhoneService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.phoneService.getById(id).subscribe(p => {
      this.phone = p;
      this.couleursText = p.couleurs.join(', ');
    });
  }

  onSubmit() {
    this.phone.couleurs = this.couleursText.split(',').map(c => c.trim());
    this.phoneService.update(this.phone.id, this.phone).subscribe(() => {
      this.router.navigate(['/phones']);
    });
  }
}
