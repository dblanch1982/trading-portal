import { Injectable, signal } from '@angular/core';
import { Credentials, User } from './user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticatedUser = signal<User | null>(null);

  readonly user = this.authenticatedUser.asReadonly();

  login(credentials: Credentials): boolean {
    const username = credentials.username.trim();

    if (username !== 'admin' || credentials.password !== 'admin') {
      this.authenticatedUser.set(null);
      return false;
    }

    this.authenticatedUser.set({ username });
    return true;
  }

  logout(): void {
    this.authenticatedUser.set(null);
  }

  isAuthenticated(): boolean {
    return this.authenticatedUser() !== null;
  }
}
