import { Component } from '@angular/core';
import {RegistrationRequest} from "../../services/models/registration-request";
import {Router} from "@angular/router";
import {AuthenticationService} from "../../services/services/authentication.service";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerRequest: RegistrationRequest = {
    email: '',
    firstName: '',
    lastName: '',
    password: ''
  }
  errorMsg: Array<string> = [];

  constructor(
    private router: Router,
    private authService: AuthenticationService
  ) {}

  register() {
    this.errorMsg = [];
    this.authService.register(this.registerRequest).then(response => {
      this.router.navigate(['/activate-account']);
    }).catch(err => {
      if (err.error.validationErrors){
      this.errorMsg = err.error.validationErrors;
      } else {
        this.errorMsg.push(err.error.businessErrorDescription);
      }
    });
  }

  login() {
    this.router.navigate(['/login']);
  }
}
