import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subject, takeUntil, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';

import { Employee } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';
import { TruncatePipePipe } from '../../../../shared/pipes/truncate.pipe-pipe';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component/loader.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component/confirm-dialog.component';

@Component({
  selector: 'app-employee-list.component',
  imports: [
    CommonModule, RouterLink, ReactiveFormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatButtonModule,
    MatIconModule, MatMenuModule, MatChipsModule,
    MatDialogModule, MatSnackBarModule, MatTooltipModule, MatSelectModule,
    HighlightDirective, TruncatePipePipe, LoaderComponent
  ],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
})
export class EmployeeListComponent {

  displayedColumns = ['avatar', 'name', 'department', 'role', 'salary', 'status', 'actions'];

  dataSource = new MatTableDataSource<Employee>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  loading = true;
  searchControl = new FormControl('');         
  departmentFilter = new FormControl('all');

  private destroy$ = new Subject<void>();
  private allEmployees: Employee[] = [];

  constructor(
    private empService: EmployeeService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEmployees();
    this.setupSearch();
    this.setupDeptFilter();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadEmployees() {
    this.empService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe(employees => {
        this.allEmployees = employees;
        this.dataSource.data = employees;
        this.loading = false;
      });
  }

  private setupSearch() {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),          
      distinctUntilChanged(),      
      takeUntil(this.destroy$)
    ).subscribe(term => {
      this.applyFilters(term ?? '', this.departmentFilter.value ?? 'all');
    });
  }

  private setupDeptFilter() {
    this.departmentFilter.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(dept => {
        this.applyFilters(this.searchControl.value ?? '', dept ?? 'all');
      });
  }

  private applyFilters(search: string, dept: string) {
    let filtered = [...this.allEmployees];

    if (dept !== 'all') {
      filtered = filtered.filter(e => e.department === dept);
    }

    if (search.trim()) {
      const lower = search.toLowerCase();
      filtered = filtered.filter(e =>
        e.name.toLowerCase().includes(lower)  ||
        e.email.toLowerCase().includes(lower) ||
        e.role.toLowerCase().includes(lower)
      );
    }

    this.dataSource.data = filtered;
    if (this.paginator) this.paginator.firstPage();
  }

  departments = ['Engineering', 'Design', 'HR', 'Marketing', 'Finance', 'Operations'];

  onDelete(employee: Employee) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Employee',
        message: `Are you sure you want to delete ${employee.name}? This action cannot be undone.`,
        confirmText: 'Delete',
        type: 'warn'
      }
    });

    dialogRef.afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(confirmed => {
        if (confirmed) {
          this.empService.delete(employee.id).subscribe(() => {
            this.snackBar.open(`${employee.name} deleted successfully`, 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadEmployees();
          });
        }
      });
  }

  onView(id: number)   { this.router.navigate(['/employees', id]); }
  onEdit(id: number)   { this.router.navigate(['/employees', id, 'edit']); }

  trackById(_index: number, employee: Employee): number {
    return employee.id;
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
