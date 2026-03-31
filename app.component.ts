import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Hospital Management System';
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  isDoctor(): boolean {
    return this.authService.isDoctor();
  }

  isReceptionist(): boolean {
    return this.authService.isReceptionist();
  }

  canManagePatients(): boolean {
    return this.isAdmin() || this.isReceptionist();
  }

  canViewAppointments(): boolean {
    return this.isAdmin() || this.isDoctor() || this.isReceptionist();
  }

  canManageAppointments(): boolean {
    return this.isAdmin() || this.isReceptionist();
  }

  canManageStaff(): boolean {
    return this.isAdmin();
  }
}
