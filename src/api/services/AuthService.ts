import { APIResponse } from '@playwright/test';
import { ApiClient } from '../clients/ApiClient';
import { Endpoints } from '../../constants/Endpoints';
import { LoginCredentials } from '../clients/AuthClient';

export class AuthService {
  constructor(private readonly apiClient: ApiClient) {}

  login(credentials: LoginCredentials): Promise<APIResponse> {
    return this.apiClient.post(Endpoints.authLogin, credentials);
  }

  logout(): Promise<APIResponse> {
    return this.apiClient.post('/auth/logout');
  }
}
