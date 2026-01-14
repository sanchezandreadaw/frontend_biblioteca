import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-pedir-libro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pedir-libro.component.html',
  styleUrl: './pedir-libro.component.css'
})
export class PedirLibroComponent {

  user_form = {
    titulo: '',

  }

  id: number = 0;

  constructor(private userService: UserService, private alertService: AlertService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.id = parseInt(localStorage.getItem("userId") || "0", 10);

    this.route.paramMap.subscribe(params => {
      const titulo = params.get('titulo');
      if (titulo) {
        this.user_form.titulo = titulo;
      }
    });
  }

  onSubmit(pedidoForm: NgForm) {
    if (pedidoForm.valid) {
      this.userService.pedirLibro(this.user_form.titulo, this.id).subscribe({
        error: (err) => {
          if (err.status == 202) {
            this.alertService.showAlertSuccess(`Libro adquirido correctamente`);
            this.router.navigate(["/home_cliente"]);
          } else {
            this.alertService.showAlertError(err.error)
          }

        },
      })
    }
    this.user_form = { titulo: '' }
    pedidoForm.resetForm();
  }


}
