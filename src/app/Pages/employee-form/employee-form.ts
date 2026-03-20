import { Component, inject } from '@angular/core';
import { EmployeeModel } from '../../Models/Employee.Model';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee-service';
import { Observable } from 'rxjs';
import { DesignationModel } from '../../Models/Designation.model';
import { Master } from '../../services/master';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule,AsyncPipe,CommonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})



export class EmployeeForm {



newEmployee: EmployeeModel = new EmployeeModel(0, '', '', '', '', '', '', '', 0);
empService=inject(EmployeeService);
masterSrv=inject(Master);
//$designationList: Observable<DesignationModel[]>;
 $designationList:Observable <DesignationModel[]>=new Observable<DesignationModel[]>();
constructor() {
  this.$designationList = this.masterSrv.getAllDesignations() as Observable<DesignationModel[]>;
  }
  onSave() {
    this.empService.saveEmployee(this.newEmployee).subscribe({
      next: (response) => {
        console.log('Employee saved successfully:', response);
    console.log('Employee Data:', this.newEmployee);
  }
});  }
}

