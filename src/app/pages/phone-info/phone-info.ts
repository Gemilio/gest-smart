import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router'; 
import { PhoneService } from '../../services/phone.service';
import { ActivatedRoute } from '@angular/router';
import { Phone } from '../../models/phone.model';

@Component({
  selector: 'app-phone-info',             
  imports: [CommonModule, RouterModule], 
  templateUrl: './phone-info.html',
  styleUrls: ['./phone-info.css']
})
export class PhoneInfo {
  phone: Phone | null = null;

  constructor(
    private phoneService: PhoneService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.phoneService.getById(id).subscribe(p => this.phone = p);
  }
}

