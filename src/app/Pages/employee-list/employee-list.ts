import { Component, inject, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { EmployeeModel } from '../../Models/Employee.Model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {

employeeList=signal<EmployeeModel[]>([]);
employeeService=inject(EmployeeService);

 ngOnInit(): void {
    this.getAllEmployee();
  }

  getAllEmployee() {
    this.employeeService.getAllEmployee().subscribe({
      next: (res: EmployeeModel[]) => {
        this.employeeList.set(res);
      }
    });
  }
}