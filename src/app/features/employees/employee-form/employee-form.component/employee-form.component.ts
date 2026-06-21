import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormArray, FormControl,
         Validators, ReactiveFormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CardsComponent } from '../../../../shared/components/card/cards.component/cards.component';
import { LoaderComponent } from '../../../../shared/components/loader/loader.component/loader.component';
import { Department } from '../../../../core/models/employee.model';
import { EmployeeService } from '../../../../core/services/employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule, RouterLink, ReactiveFormsModule,
    MatInputModule, MatFormFieldModule, MatButtonModule,
    MatIconModule, MatSelectModule, MatRadioModule,
    MatSnackBarModule, MatDividerModule, MatProgressSpinnerModule,
    CardsComponent, LoaderComponent
  ],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  isEditMode = false;
  employeeId: number | null = null;
  loading = false;
  submitting = false;

  departments: Department[] = ['Engineering', 'Design', 'HR', 'Marketing', 'Finance', 'Operations'];
  statuses = ['active', 'inactive', 'on-leave'];

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private empService: EmployeeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.buildForm();
    this.checkEditMode();
  }

  private buildForm() {
    this.form = this.fb.group({
      name:       ['', [Validators.required, Validators.minLength(2)]],
      email:      ['', [Validators.required, Validators.email]],
      phone:      ['', [Validators.required, Validators.pattern('^[+][0-9 ]{10,15}$')]],
      department: ['', Validators.required],
      role:       ['', Validators.required],
      salary:     [null, [Validators.required, Validators.min(10000)]],
      status:     ['active', Validators.required],
      joinDate:   ['', Validators.required],
      address:    [''],
      manager:    [''],

      /* FormArray — starts empty, skills added dynamically */
      skills: this.fb.array([])
    });
  }

  /* Getter — access the skills FormArray cleanly */
  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  /* Getter — shorthand for template validation checks */
  get f() { return this.form.controls; }

  addSkill(value: string = '') {
    /* Push a new FormControl into the FormArray */
    this.skills.push(new FormControl(value, Validators.required));
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  private checkEditMode() {
    /* Read :id from route — if it exists, we're in edit mode */
    const id = this.route.snapshot.paramMap.get('id');

    if (id && this.route.snapshot.url.some(s => s.path === 'edit')) {
      this.isEditMode = true;
      this.employeeId = +id;   // + converts string to number
      this.loading = true;

      this.empService.getById(this.employeeId)
        .pipe(takeUntil(this.destroy$))
        .subscribe(employee => {
          if (employee) {
            /* patchValue — fills matching fields, ignores non-existing ones.
               (setValue would throw if a field is missing) */
            this.form.patchValue({
              name:       employee.name,
              email:      employee.email,
              phone:      employee.phone,
              department: employee.department,
              role:       employee.role,
              salary:     employee.salary,
              status:     employee.status,
              joinDate:   employee.joinDate,
              address:    employee.address,
              manager:    employee.manager
            });

            /* Populate skills FormArray */
            employee.skills.forEach(skill => this.addSkill(skill));
          }
          this.loading = false;
        });
    } else {
      /* Add mode — start with one empty skill */
      this.addSkill();
    }
  }

  onSubmit() {
    this.form.markAllAsTouched();   // show all errors
    if (this.form.invalid) return;

    this.submitting = true;

    const formValue = this.form.value;

    if (this.isEditMode && this.employeeId) {
      this.empService.update(this.employeeId, formValue)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.snackBar.open('Employee updated successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/employees', this.employeeId]);
            this.submitting = false;
          },
          error: () => { this.submitting = false; }
        });
    } else {
      /* avatar: take initials from name */
      const avatar = formValue.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase();
      this.empService.create({ ...formValue, avatar })
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (emp) => {
            this.snackBar.open('Employee added successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/employees', emp.id]);
            this.submitting = false;
          },
          error: () => { this.submitting = false; }
        });
    }
  }

  ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
}