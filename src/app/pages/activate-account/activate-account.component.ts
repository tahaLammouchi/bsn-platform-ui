import { Component } from '@angular/core';
import {Router} from "@angular/router";
import {AuthenticationService} from "../../services/services/authentication.service";

@Component({
  selector: 'app-activate-account',
  templateUrl: './activate-account.component.html',
  styleUrls: ['./activate-account.component.scss']
})
export class ActivateAccountComponent {
  message: string = '';
  isOkay: boolean = false;
  submitted: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthenticationService
  ) {
  }

  onCodeCompleted(token: string) {
    this.confirmAcoount(token);
  }

  private confirmAcoount(token: string){
    this.authService.activateAccount(token).then(
      () => {
        this.isOkay = true;
        this.message = 'Account activated successfully. You can now log in.';
        this.submitted = true;
      }
    ).catch(
      (error) => {
        this.isOkay = false;
        this.message = error.error?.message || 'Token has been expired or invalid';
        this.submitted = true;
      }

    )
  }
  navigateToLogin() {
    this.router.navigate(['/login']);
  }

}
