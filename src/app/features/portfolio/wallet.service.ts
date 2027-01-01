import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserInformationDto {
  username: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}

export interface WalletInformationDto {
  id: number;
  name: string;
  description: string;
}

export interface CreateWalletRequest {
  name: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class WalletService {
  private readonly http = inject(HttpClient);

  register(request: RegisterRequest): Observable<UserInformationDto> {
    return this.http.post<UserInformationDto>('/api/auth/register', request);
  }

  createWallet(request: CreateWalletRequest, credentials: RegisterRequest): Observable<WalletInformationDto> {
    return this.http.post<WalletInformationDto>('/wallet', request, { headers: this.authHeaders(credentials) });
  }

  getWallet(id: number, credentials: RegisterRequest): Observable<WalletInformationDto> {
    return this.http.get<WalletInformationDto>('/wallet', {
      headers: this.authHeaders(credentials),
      params: { walletId: id }
    });
  }

  private authHeaders(credentials: RegisterRequest): HttpHeaders {
    const bytes = new TextEncoder().encode(`${credentials.username}:${credentials.password}`);
    const encoded = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
    return new HttpHeaders({ Authorization: `Basic ${encoded}` });
  }
}