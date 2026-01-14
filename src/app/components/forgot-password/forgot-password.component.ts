import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service';
import { AlertService } from '../../services/alert.service';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {

  modalVisible: boolean = false;

  formulario_cambio_clave = {
    DNI: '',
    nuevaClave: '',
    confirmarClave: ''
  }

  constructor(private loginService: LoginService, private userService: UserService,
    private alertService: AlertService, private router: Router, public modalService: ModalService) { }

  forgotPassword(formulario: NgForm) {

    if (!this.modalService.verifyPasswords(this.formulario_cambio_clave.nuevaClave, this.formulario_cambio_clave.confirmarClave)) {
      return;
    }

    if (formulario.valid) {
      console.log("DNI -> " + this.formulario_cambio_clave.DNI);
      this.userService.forgotPassword(this.formulario_cambio_clave.DNI, this.formulario_cambio_clave.nuevaClave).subscribe({
        next: (res) => {

          this.showSuccesAlertAndReload();
        },
        error: (err) => {
          if (err.status == 202) {
            this.showSuccesAlertAndReload();
          }
          this.alertService.showAlertError("Error al actualizar la clave");

        }
      })
    }
    this.formulario_cambio_clave = { DNI: '', nuevaClave: '', confirmarClave: '' }
    formulario.resetForm();
  }




  showSuccesAlertAndReload() {
    this.alertService.showAlertSuccess("Clave actualizada correctamente");
    this.router.navigate(["/"]);
  }

}
