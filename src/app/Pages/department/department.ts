import { Component, inject,OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentModel } from '../../Models/Department.model';
import { Master } from '../../services/master';
import { FormField } from "@angular/forms/signals";

@Component({
  selector: 'app-department',
  imports: [FormsModule],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class Department implements OnInit {
newDepObj:DepartmentModel=new DepartmentModel();
masterService=inject(Master);
deptList=signal<DepartmentModel[]>([]);

ngOnInit(): void {
  this.getAllDepartments();
}
onEdit(item:DepartmentModel){
  this.newDepObj=item;
}
onReset(){
  this.newDepObj=new DepartmentModel();
  
}
onSaveDept(){
   this.masterService.saveDept(this.newDepObj).subscribe(
    {
      next: (result: any) => {
        
        alert("Department added successfully");
this.getAllDepartments();
      },
      error: (err) => {
  
        console.error("Error adding department:", err);
        alert("Failed to add department. Please try again.");
      }
    }
   );
}

onUpdateDept(){
   this.masterService.updateDept(this.newDepObj).subscribe(
    {
      next: (result: any) => {
        
        alert("Department updated successfully");
this.getAllDepartments();
      },
      error: (err) => {
  
        console.error("Error updating department:", err);
        alert("Failed to update department. Please try again.");
      }
    }
   );
}


getAllDepartments(){
  this.masterService.getAllDepart().subscribe(
    {
    next: (result: any) => {
      this.deptList.set(result);
      
    }
  });
 
}
}