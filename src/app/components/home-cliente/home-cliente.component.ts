import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-cliente',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home-cliente.component.html',
  styleUrl: './home-cliente.component.css'
})
export class HomeClienteComponent {


  nombre: String | null = '';
  constructor(private router: Router) { }

  ngOnInit(): void {
    if (localStorage.getItem("userNombre") != null) {
      this.nombre = localStorage.getItem("userNombre");
    }
  }

  logOut() {
    localStorage.clear();
    this.router.navigate(["/"]);
  }

}
