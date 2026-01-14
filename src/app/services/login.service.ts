import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../models/Login';
import { LoginResponse } from '../models/LoginResponse';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) { }

  login_user(dni: string, clave: string): Observable<LoginResponse> {
    const url = `${this.apiUrl}/login_user`;
    const body = { dni, clave };
    return this.http.post<LoginResponse>(url, body);
  }
}
