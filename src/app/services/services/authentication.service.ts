import { Injectable, inject } from '@angular/core';
import { Api } from '../api';
import {ActivateAccount$Params, Authenticate$Params, Register$Params, activateAccount, authenticate, register} from '../functions';
import {RegistrationRequest} from "../models/registration-request";
import {AuthenticationRequest} from "../models/authentication-request";
import {AuthenticationResponse} from "../models/authentication-response";

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private api = inject(Api);

  /**
   * Authentifie un utilisateur
   */
  async authenticate(request: AuthenticationRequest): Promise<AuthenticationResponse> {
    const params: Authenticate$Params = { body: request };
    return await this.api.invoke(authenticate, params);
  }

  /**
   * Enregistre un nouvel utilisateur
   */
  async register(request: RegistrationRequest): Promise<{}> {
    const params: Register$Params = { body: request };
    return await this.api.invoke(register, params);
  }

  /**
   * Active un compte utilisateur
   */
  async activateAccount(token: string): Promise<void> {
    const params: ActivateAccount$Params = { token };
    return await this.api.invoke(activateAccount, params);
  }
}
