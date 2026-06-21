import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { trigger, transition, style, animate } from '@angular/animations';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { Employee } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';
import { CardsComponent } from '../../../../shared/components/card/cards.component/cards.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component/loader.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component/confirm-dialog.component';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    MatButtonModule, MatIconModule, MatChipsModule, MatDividerModule, MatDialogModule, MatSnackBarModule,
    CardsComponent, LoaderComponent
  ],
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss'],
  animations: [
    /* fadeIn animation — plays when component enters */
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(16px)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class EmployeeDetailComponent implements OnInit, OnDestroy {
  employee: Employee | null = null;
  loading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private empService: EmployeeService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.empService.getById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(emp => {
        this.employee = emp ?? null;
        this.loading = false;
      });
  }

  onDelete() {
    if (!this.employee) return;
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: { title: 'Delete Employee', message: `Delete ${this.employee.name}?`, type: 'warn', confirmText: 'Delete' }
    });
    ref.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(ok => {
      if (ok && this.employee) {
        this.empService.delete(this.employee.id).subscribe(() => {
          this.snackBar.open('Employee deleted', 'Close', { duration: 3000 });
          this.router.navigate(['/employees']);
        });
      }
    });
  }

  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
}