import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export interface LoginCredentials {
  username: string;
  password: string;
}

export class AuthClient {
  private accessToken: string | undefined;

  constructor(
    private readonly request: APIRequestContext,
    private readonly apiClient: ApiClient,
  ) {}

  async obtainToken(credentials: LoginCredentials, loginEndpoint: string): Promise<string> {
    const response = await this.apiClient.post(loginEndpoint, credentials);
    if (!response.ok()) {
      throw new Error(`Authentication failed with status ${response.status()}`);
    }
    const body = (await response.json()) as { accessToken?: string; token?: string };
    const token = body.accessToken ?? body.token;
    if (!token) throw new Error('Authentication response did not contain an access token');
    this.accessToken = token;
    return token;
  }

  bearerHeaders(): Record<string, string> {
    return this.accessToken ? { Authorization: `Bearer ${this.accessToken}` } : {};
  }

  async refreshToken(loginEndpoint: string, credentials: LoginCredentials): Promise<string> {
    this.accessToken = undefined;
    return this.obtainToken(credentials, loginEndpoint);
  }

  clearToken(): void {
    this.accessToken = undefined;
  }

  currentToken(): string | undefined {
    return this.accessToken;
  }

  async healthCheck(endpoint: string): Promise<APIResponse> {
    return this.request.get(endpoint);
  }
}
