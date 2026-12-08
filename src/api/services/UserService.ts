import { APIResponse } from '@playwright/test';
import { ApiClient } from '../clients/ApiClient';
import { Endpoints } from '../../constants/Endpoints';
import { CreateUserRequest, UpdateUserRequest } from '../models/UserRequest';

export class UserService {
  constructor(private readonly apiClient: ApiClient) {}

  createUser(payload: CreateUserRequest): Promise<APIResponse> {
    return this.apiClient.post(Endpoints.users, payload);
  }

  getUserById(id: string | number): Promise<APIResponse> {
    return this.apiClient.get(Endpoints.userById(id));
  }

  getAllUsers(params?: Record<string, string | number>): Promise<APIResponse> {
    return params
      ? this.apiClient.get(Endpoints.users, { params })
      : this.apiClient.get(Endpoints.users);
  }

  updateUser(id: string | number, payload: UpdateUserRequest): Promise<APIResponse> {
    return this.apiClient.put(Endpoints.userById(id), payload);
  }

  patchUser(id: string | number, payload: UpdateUserRequest): Promise<APIResponse> {
    return this.apiClient.patch(Endpoints.userById(id), payload);
  }

  deleteUser(id: string | number): Promise<APIResponse> {
    return this.apiClient.delete(Endpoints.userById(id));
  }
}
