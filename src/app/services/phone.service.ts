import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Phone } from '../models/phone.model';

@Injectable({ providedIn: 'root' })
export class PhoneService {
  private api = 'http://localhost:3001/phones';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Phone[]> {
    return this.http.get<Phone[]>(this.api);
  }

  getById(id: number): Observable<Phone> {
    return this.http.get<Phone>(`${this.api}/${id}`);
  }

  add(phone: Phone): Observable<Phone> {
    return this.http.post<Phone>(this.api, phone);
  }

  update(id: number, phone: Phone): Observable<Phone> {
    return this.http.put<Phone>(`${this.api}/${id}`, phone);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}

