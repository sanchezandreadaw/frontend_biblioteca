import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { LibroRequest } from '../../models/LibroRequest';
import { MisLibrosResponse } from '../../models/MisLibrosResponse';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mis-libros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mis-libros.component.html',
  styleUrl: './mis-libros.component.css'
})
export class MisLibrosComponent {

  id: number = 0;
  libros: MisLibrosResponse[] = [];

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.id = parseInt(localStorage.getItem("userId") || "0", 10);
    this.userService.getMisLibros(this.id).subscribe({
      next: (res: MisLibrosResponse[]) => {
        this.libros = res;
      }
    })
  }
}
