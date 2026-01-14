import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-devolver-libro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './devolver-libro.component.html',
  styleUrl: './devolver-libro.component.css'
})
export class DevolverLibroComponent {

  user_form = {
    titulo: '',
  }
  idUsuario: number = 0;

  constructor(private userService: UserService, private router: Router, private alertService: AlertService) { }

  ngOnInit(): void {
    this.idUsuario = parseInt(localStorage.getItem("userId") || "0", 10);

  }

  onSubmit(devolver_formulario: NgForm) {

    if (devolver_formulario.valid) {

      this.userService.devolverLibro(this.user_form.titulo, this.idUsuario).subscribe({
        error: (err) => {
          if (err.status == 202) {
            this.alertService.showAlertSuccess("Libro devuelto correctamente");
            this.router.navigate(["/home_cliente"]);
          }
          else {
            this.alertService.showAlertError(err.error);
          }
        },
      })
    }
    this.user_form = { titulo: '' }
    devolver_formulario.resetForm();

  }

}
