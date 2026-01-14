import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { HomeClienteComponent } from './components/home-cliente/home-cliente.component';
import { PedirLibroComponent } from './components/pedir-libro/pedir-libro.component';
import { DevolverLibroComponent } from './components/devolver-libro/devolver-libro.component';
import { VerLibrosDisponiblesComponent } from './components/ver-libros-disponibles/ver-libros-disponibles.component';
import { MisLibrosComponent } from './components/mis-libros/mis-libros.component';
import { MisSancionesComponent } from './components/mis-sanciones/mis-sanciones.component';
import { CambiarClaveComponent } from './components/cambiar-clave/cambiar-clave.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { AltaClienteComponent } from './components/alta-cliente/alta-cliente.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'home_cliente', component: HomeClienteComponent },
    { path: 'pedir_libro', component: PedirLibroComponent },
    { path: 'pedir_libro/:titulo', component: PedirLibroComponent },
    { path: 'devolver_libro', component: DevolverLibroComponent },
    { path: 'ver_libros', component: VerLibrosDisponiblesComponent },
    { path: 'mis_libros', component: MisLibrosComponent },
    { path: 'mis_sanciones', component: MisSancionesComponent },
    { path: 'cambiar_clave', component: CambiarClaveComponent },
    { path: 'forgot_password', component: ForgotPasswordComponent },
    { path: 'alta_cliente', component: AltaClienteComponent }
];
