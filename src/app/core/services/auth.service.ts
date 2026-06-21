import { computed, Injectable, signal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

export interface AuthUser {
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'viewer';
}

const VALID_USERS = [
  { email: 'admin@company.com', password: 'admin123', name: 'Admin User', role: 'admin' as const },
  { email: 'manager@company.com', password: 'manager123', name: 'Raj Patel', role: 'manager' as const }
];

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  currentUser = signal<AuthUser | null>(this.loadFromStorage());

  isLoggedIn = computed(() => this.currentUser() !== null);
  userRole   = computed(() => this.currentUser()?.role ?? null);

  login(email: string, password: string): Observable<{ success: boolean; message: string }> {
    const user = VALID_USERS.find(u => u.email === email && u.password === password);

    if (user) {
      const authUser: AuthUser = { email: user.email, name: user.name, role: user.role };
      this.currentUser.set(authUser);                          
      localStorage.setItem('emp_user', JSON.stringify(authUser)); 
      return of({ success: true, message: 'Login successful' }).pipe(delay(800));
    }

    return of({ success: false, message: 'Invalid credentials' }).pipe(delay(800));
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('emp_user');
  }

  private loadFromStorage(): AuthUser | null {
    const stored = localStorage.getItem('emp_user');
    return stored ? JSON.parse(stored) : null;
  }




}
