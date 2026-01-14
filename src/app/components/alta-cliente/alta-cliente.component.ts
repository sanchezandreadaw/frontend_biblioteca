import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-alta-cliente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alta-cliente.component.html',
  styleUrl: './alta-cliente.component.css'
})
export class AltaClienteComponent {

  constructor(private userService: UserService, private router: Router, private alertService: AlertService) { }

  formulario_registro = {
    nombre: '',
    apellidos: '',
    DNI: '',
    clave: '',
    confirmarClave: '',
    telefono: '',
    correo: ''
  };

  registrarUsuario(form: any) {
    if (form.valid) {
      this.userService.altaCliente(this.formulario_registro.nombre, this.formulario_registro.apellidos,
        this.formulario_registro.DNI, this.formulario_registro.clave, this.formulario_registro.telefono,
        this.formulario_registro.correo).subscribe({
          next: (res) => {
            this.AlertAndNavigate();
          },
          error: (err) => {
            if (err.status == 202) {
              this.AlertAndNavigate();
            }
            this.alertService.showAlertError("Error al completar el registro");
          }
        })

      this.formulario_registro = {
        nombre: '', apellidos: '', DNI: '', clave: '', confirmarClave: '', telefono: '', correo: ''
      };
      form.resetForm();
    }
  }

  AlertAndNavigate() {
    this.alertService.showAlertSuccess("Te has registrado correctamente");
    this.router.navigate(["/"]);
  }

}
