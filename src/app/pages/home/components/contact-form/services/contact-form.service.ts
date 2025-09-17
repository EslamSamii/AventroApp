import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

export type ContactFormData = {
  full_name: string;
  email: string;
  phone_number: string;
  company_name?: string;
  position?: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactFormService {
  constructor(private _HttpClient: HttpClient) {}

  public contactUs(data: ContactFormData): Observable<any>{
    const payload = {
      fields: {...data, phone_number: data.phone_number.toString()}
    }
    return this._HttpClient.post(`${environment.air_table_url}${environment.air_table_contact_us_table_id}`,payload, {
      headers: {
        Authorization: `Bearer ${environment.token}`,
        'Content-Type': 'application/json'
      }
    })
  }
}
