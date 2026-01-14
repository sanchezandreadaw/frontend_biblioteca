import { Injectable } from "@angular/core";
import { NgForm } from "@angular/forms";
import { AlertService } from "./alert.service";

@Injectable({
    providedIn: 'root'
})

export class ModalService {

    constructor(private alertService: AlertService) { }

    verifyPasswords(nuevaClave: string, confirmarNuevaClave: string): boolean {
        if (confirmarNuevaClave !== nuevaClave) {
            this.alertService.showAlertError("Las claves no coinciden");
            return false;
        }
        return true;
    }
}