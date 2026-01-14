import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PedirDevolverLibro } from '../models/PedirDevolverLibro';
import { LibroRequest } from '../models/LibroRequest';
import { MisLibrosResponse } from '../models/MisLibrosResponse';
import { SancionResponse } from '../models/SancionReponse';
import { CambiarClave } from '../models/CambiarClave';
import { LibrosDisponiblesResponse } from '../models/LibrosDisponiblesResponse';
import { ForgotPassword } from '../models/ForgotPassword';
import { AltaUsuario } from '../models/AltaUsuario';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:8080/api/users';
  private apiLibrosUrl = 'http://localhost:8080/api/libros';

  pedirLibro(titulo: string, id: number): Observable<PedirDevolverLibro> {
    const url = `${this.apiUrl}/pedir_libro`;
    const body = { titulo, id };
    return this.http.put<PedirDevolverLibro>(url, body);
  }

  devolverLibro(titulo: string, id: number): Observable<PedirDevolverLibro> {
    const url = `${this.apiUrl}/devolver_libro`;
    const body = { titulo, id };
    return this.http.put<PedirDevolverLibro>(url, body);
  }

  altaCliente(nombre: string, apellidos: string, DNI: string, clave: string, telefono: string, correo: string): Observable<AltaUsuario> {
    const url = `${this.apiUrl}/alta_cliente`;
    const body = { nombre, apellidos, DNI, clave, telefono, correo }
    return this.http.post<AltaUsuario>(url, body);
  }

  cambiarClave(id: number, nuevaClave: string): Observable<CambiarClave> {
    const url = `${this.apiUrl}/cambiar_clave`;
    const body = { id, nuevaClave };
    return this.http.put<CambiarClave>(url, body);
  }

  forgotPassword(DNI: string, nuevaClave: string): Observable<ForgotPassword> {
    const url = `${this.apiUrl}/forgot_password`;
    const body = { DNI, nuevaClave }
    return this.http.put<ForgotPassword>(url, body);
  }

  getMisLibros(id: number): Observable<MisLibrosResponse[]> {
    const url = `${this.apiUrl}/getLibrosUser`;
    return this.http.get<MisLibrosResponse[]>(`${url}?id=${id}`);
  }

  getMisSanciones(id: number): Observable<SancionResponse> {
    const url = `${this.apiUrl}/getSancionesUser`;
    return this.http.get<SancionResponse>(`${url}?id=${id}`);
  }

  getCatalogo(): Observable<LibrosDisponiblesResponse[]> {
    const url = `${this.apiLibrosUrl}/getLibrosDisponibles`;
    return this.http.get<LibrosDisponiblesResponse[]>(url);
  }



}
