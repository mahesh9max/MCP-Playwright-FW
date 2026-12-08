export interface CreateUserRequest {
  name: string;
  username: string;
  email: string;
  phone?: string;
}

export interface UpdateUserRequest {
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
}
