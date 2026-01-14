import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mis-sanciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mis-sanciones.component.html',
  styleUrl: './mis-sanciones.component.css'
})
export class MisSancionesComponent {

  id: number = 0;
  fecha_fin_penalizacion: Date | null = null;
  fecha_actual: Date = new Date();

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.id = parseInt(localStorage.getItem("userId") || "0", 10);
    this.userService.getMisSanciones(this.id).subscribe({
      next: (res) => {
        if (res.fecha_max_sancion != null) {
          this.fecha_fin_penalizacion = res.fecha_max_sancion;
        }
      },
      error: (err) => { }
    });

  }



}
