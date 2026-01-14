import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor() { }

  showAlertError(error_message: string) {
    return Swal.fire({
      icon: "error",
      title: "Se ha producido un error",
      text: error_message,
      theme: "dark"
    });
  }

  showAlertSuccess(success_message: string) {
    return Swal.fire({
      icon: "success",
      title: "Operación realizada correctamente",
      text: success_message,
      theme: "dark"
    });
  }
}
