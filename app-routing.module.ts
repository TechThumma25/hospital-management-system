import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

const routes: Routes = [
  // Default route
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  
  // Authentication routes
  { path: 'login', loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent) },
  
  // Dashboard route
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  
  // Patient routes
  { 
    path: 'patients', 
    loadComponent: () => import('./components/patients/patients.component').then(m => m.PatientsComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN', 'RECEPTIONIST'] }
  },
  
  // Appointment routes
  { 
    path: 'appointments', 
    loadComponent: () => import('./components/appointments/appointment-list.component').then(m => m.AppointmentListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN', 'DOCTOR', 'RECEPTIONIST'] }
  },
  
  // Staff routes (Admin only)
  { 
    path: 'staff', 
    loadComponent: () => import('./components/staff/staff-list.component').then(m => m.StaffListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },
  
  // Unauthorized page
  { 
    path: 'unauthorized', 
    loadComponent: () => import('./components/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
  },
  
  // Wildcard route
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
