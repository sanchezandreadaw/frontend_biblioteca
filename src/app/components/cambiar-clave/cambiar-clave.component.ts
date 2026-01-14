import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { AlertService } from '../../services/alert.service';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-cambiar-clave',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cambiar-clave.component.html',
  styleUrl: './cambiar-clave.component.css'
})
export class CambiarClaveComponent {
  user_form = {
    id: 0,
    nuevaClave: '',
    confirmarClave: ''
  }

  constructor(
    private userService: UserService,
    private router: Router,
    private alertService: AlertService,
    private modalService: ModalService
  ) { }

  ngOnInit(): void {
    const idUsuario = parseInt(localStorage.getItem("userId") || "0", 10);
    this.user_form.id = idUsuario;
    console.log("Id de usuario:", this.user_form.id);
  }

  onSubmit(login_formulario: NgForm) {
    if (!this.modalService.verifyPasswords(this.user_form.nuevaClave, this.user_form.confirmarClave)) {
      return;
    }
    if (!this.verifyForm(login_formulario)) {
      return;
    }

    this.user_form.nuevaClave = '';
    this.user_form.confirmarClave = '';
    login_formulario.resetForm({ id: this.user_form.id, nuevaClave: '', confirmarClave: '' });
  }

  verifyForm(login_formulario: NgForm) {
    if (!login_formulario.valid) {
      this.alertService.showAlertError("Los datos introducidos no son correctos");
      return false;
    }
    console.log('Datos del formulario: ', this.user_form.nuevaClave + " - " + this.user_form.id)
    this.userService.cambiarClave(this.user_form.id, this.user_form.nuevaClave).subscribe({
      next: (res) => {
      },
      error: (err) => {
        if (err.status == 200 || err.status == 202) {
          this.alertService.showAlertSuccess("Clave actualizada correctamente");
          this.router.navigate(["/home_cliente"]);
        } else {
          this.alertService.showAlertError(`Error al cambiar la clave ${err.error}`);
        }
      }
    })
    return true;

  }


}
