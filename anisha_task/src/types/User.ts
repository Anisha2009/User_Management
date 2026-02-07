export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export type UserFormData = Omit<User, "id">;