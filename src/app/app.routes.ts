import { Routes } from '@angular/router';
import { authGuardGuard } from './core/guards/auth.guard-guard';

export const routes: Routes = [

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    
    {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component/login.component').then(m => m.LoginComponent)
    },
    
    {
    path: 'dashboard',
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard.component/dashboard.component').then(m => m.DashboardComponent)
    },
    
    {
    path: 'employees',
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./features/employees/employee-list/employee-list.component/employee-list.component')
        .then(m => m.EmployeeListComponent)
    },
    
    {
    path: 'employees/new',
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./features/employees/employee-form/employee-form.component/employee-form.component')
        .then(m => m.EmployeeFormComponent)
    },

    {
    path: 'employees/:id',
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./features/employees/employee-detail/employee-detail.component/employee-detail.component')
        .then(m => m.EmployeeDetailComponent)
    },
  
    {
    path: 'employees/:id/edit',
    canActivate: [authGuardGuard],
    loadComponent: () =>
      import('./features/employees/employee-form/employee-form.component/employee-form.component')
        .then(m => m.EmployeeFormComponent)
    },

    {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found.component/not-found.component').then(m => m.NotFoundComponent)
    } 


];
