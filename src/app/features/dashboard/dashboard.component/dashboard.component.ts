import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { Subject, forkJoin, takeUntil } from 'rxjs';
import { Chart, registerables } from 'chart.js';

import { EmployeeService } from '../../../core/services/employee.service';
import { AuthService } from '../../../core/services/auth.service';
import { DashboardStats } from '../../../core/models/employee.model';
import { CardsComponent } from '../../../shared/components/card/cards.component/cards.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component/loader.component';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard.component',
  imports: [CommonModule, RouterLink, MatIconModule, MatButtonModule, MatDividerModule, CardsComponent, LoaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {

  @ViewChild('deptChart') deptChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('salaryChart') salaryChartRef!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStats | null = null;
  loading = true;
  private charts: Chart[] = [];          
  private destroy$ = new Subject<void>(); 
  private deptData: { dept: string; count: number }[] = [];

  constructor(
    private empService: EmployeeService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit() {
    forkJoin({
      stats: this.empService.getDashboardStats(),
      deptData: this.empService.getByDepartment()
    })
    .pipe(takeUntil(this.destroy$))
    .subscribe(({ stats, deptData }) => {
      this.stats = stats;
      this.deptData = deptData;
      this.loading = false;
      /* Force change detection and trigger chart building */
      this.cdr.detectChanges();
      setTimeout(() => this.buildCharts(), 50);
    });
  }

  ngAfterViewInit() {
    /* Charts are built after data loads */
  }

  private buildCharts() {
    if (!this.deptChartRef || !this.deptData.length) return;

    /* Destroy old charts before creating new ones (prevents canvas reuse error) */
    this.charts.forEach(c => c.destroy());
    this.charts = [];

    /* Department bar chart */
    const deptChart = new Chart(this.deptChartRef.nativeElement, {
      type: 'bar',
      data: {
        labels: this.deptData.map(d => d.dept),
        datasets: [{
          label: 'Headcount',
          data: this.deptData.map(d => d.count),
          backgroundColor: [
            'rgba(63,81,181,0.8)', 'rgba(255,64,129,0.8)',
            'rgba(76,175,80,0.8)', 'rgba(255,152,0,0.8)',
            'rgba(0,188,212,0.8)', 'rgba(156,39,176,0.8)'
          ],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
      }
    });
    const salaryChart = new Chart(this.salaryChartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Active', 'On Leave', 'Inactive'],
        datasets: [{
          data: [
            this.stats?.activeEmployees ?? 0,
            this.stats?.onLeave ?? 0,
            (this.stats?.totalEmployees ?? 0) - (this.stats?.activeEmployees ?? 0) - (this.stats?.onLeave ?? 0)
          ],
          backgroundColor: ['rgba(76,175,80,0.8)', 'rgba(255,152,0,0.8)', 'rgba(244,67,54,0.8)'],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });

    this.charts.push(deptChart, salaryChart);
  }

  ngOnDestroy() {
    this.charts.forEach(c => c.destroy()); // clean up Chart.js instances
    this.destroy$.next();
    this.destroy$.complete();
  }


}
