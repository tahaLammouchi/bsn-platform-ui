import { Component } from '@angular/core';
import { AuthenticationRequest } from 'src/app/services/models';
import {Router} from "@angular/router";
import {AuthenticationService} from "../../services/services/authentication.service";
import {TokenService} from "../../services/token/token.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  authRequest: AuthenticationRequest = {email: '', password: ''};
  errorMsg: Array<string> = [];
  constructor(
    private router: Router,
    private authService: AuthenticationService,
    private tokenService: TokenService
  ) {}

  login() {
    this.errorMsg = [];
    this.authService.authenticate(this.authRequest).then(response => {
      this.tokenService.setToken(response.token as string);
      this.router.navigate(['/books']);
    }).catch(err => {
      console.log(err);
      if (err.error.validationErrors){
        this.errorMsg = err.error.validationErrors;
      } else {
        this.errorMsg.push(err.error.businessErrorDescription);
      }
    });
  }
  register() {
    this.router.navigate(['/register']);
  }
}
