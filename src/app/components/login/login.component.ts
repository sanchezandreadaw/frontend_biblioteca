import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from '../../services/login.service';
import { Router, RouterLink } from '@angular/router';
import { AlertService } from '../../services/alert.service';
import { ForgotPasswordComponent } from "../forgot-password/forgot-password.component";
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  login_form = {
    dni: '',
    clave: ''
  }

  constructor(private loginService: LoginService,
    private alertService: AlertService, private router: Router, public modalService: ModalService) { }

  onSubmit(login_formulario: NgForm) {

    if (login_formulario.valid) {
      this.loginService.login_user(this.login_form.dni, this.login_form.clave).subscribe({
        next: (res) => {
          if (res != null) {
            localStorage.setItem("userId", res.id.toString());
            localStorage.setItem("userNombre", res.nombre);
          }
          this.router.navigate(['/home_cliente']);
        },
        error: (err) => {
          if (err.status == 0) {
            this.alertService.showAlertError("Error desconocido");
          } else {
            this.alertService.showAlertError(err.error)
          }
        }
      })
    }
    this.login_form = { dni: '', clave: '' }
    login_formulario.resetForm();
  }





}
