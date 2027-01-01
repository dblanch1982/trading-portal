export interface User {
  username: string;
}

export interface UserRegister {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  phone: string;
  password: string;
}

export interface Credentials {
  username: string;
  password: string;
}
