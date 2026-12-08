export const Endpoints = {
  users: '/users',
  authLogin: '/auth/login',
  userById: (id: string | number): string => `/users/${id}`,
} as const;
