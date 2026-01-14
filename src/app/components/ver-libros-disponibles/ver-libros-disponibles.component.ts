import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { LibrosDisponiblesResponse } from '../../models/LibrosDisponiblesResponse';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-ver-libros-disponibles',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ver-libros-disponibles.component.html',
  styleUrl: './ver-libros-disponibles.component.css'
})
export class VerLibrosDisponiblesComponent {

  librosDisponibles: LibrosDisponiblesResponse[] = [];

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    this.userService.getCatalogo().subscribe({
      next: (res) => {
        this.librosDisponibles = res;
        console.log(res);
      },
      error: (err) => { }
    });

  }



}
