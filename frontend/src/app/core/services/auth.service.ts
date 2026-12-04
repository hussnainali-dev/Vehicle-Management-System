import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject, tap } from 'rxjs';
import { apiBaseUrl } from '../../environments/environment.dev';
import { LoadingService } from './common/loading/loading.service';
import { finalize } from 'rxjs/operators';

interface LoginResponse {
  token: string;
  username: string;
  is_admin: boolean;
  id: number;
  email: string;
  name: string;
  contactNumber: string;
  dateOfBirth: string | null;
  image: string;
  roleId: number | null;
  roleName: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = `${apiBaseUrl}auth/`;
  private currentUserSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router, private snackBar: MatSnackBar, private loadingService: LoadingService) {}

  login(email: string, password: string) {

    this.loadingService.show();

    return this.http.post<LoginResponse>(`${this.baseUrl}login/`, { email, password })
      .pipe(
        tap(res => {
          const { token, ...user } = res;
          localStorage.setItem('jwt_token', token);
          localStorage.setItem('user', JSON.stringify(user));
          this.currentUserSubject.next(user);
        }),
         finalize(() => {
          this.loadingService.hide();
        })
      );
  }

  logout() {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.snackBar.open('Logged out successfully!', '', { duration: 3000, panelClass: ['success-snackbar'] });
    this.router.navigate(['/PakClassified/login/form']);
  }

  getToken() {
    return localStorage.getItem('jwt_token');
  }

  getUserFromStorage() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
  const user = this.getUserFromStorage();
  return !!(user?.is_admin || user?.role?.name === 'Admin');
}
}
