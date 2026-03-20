// import { Component, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { DesignationModel } from '../../Models/Department.model';
// import { Master } from '../../services/master';

// @Component({
//   selector: 'app-designation',
//   standalone: true,
//   imports: [FormsModule, CommonModule],
//   templateUrl: './designation.html',
//   styleUrl: './designation.css'
// })
// // export class Designation {

// // designationObj:any={
// // designationId:0,
// // departmentId:0,
// // designationName:''
// // }

// // departmentList:any[]=[
// // {departmentId:1,departmentName:'HR'},
// // {departmentId:2,departmentName:'Software'},
// // {departmentId:3,departmentName:'QA'}
// // ]

// // designationList:any[]=[]

// // saveDesignation(){

// // this.designationList.push({
// // ...this.designationObj,
// // departmentName:this.getDepartmentName(this.designationObj.departmentId)
// // })

// // this.resetForm()

// // }

// // getDepartmentName(id:number){
// // const dept=this.departmentList.find(d=>d.departmentId==id)
// // return dept?dept.departmentName:''
// // }

// // resetForm(){

// // this.designationObj={
// // designationId:0,
// // departmentId:0,
// // designationName:''
// // }

// // }

// // editDesignation(item:any){

// // this.designationObj={...item}

// // }

// // deleteDesignation(index:number){

// // this.designationList.splice(index,1)

// // }

// // }

// export class Designation implements OnInit {

//   departmentList: any[] = [];
//   designationList: any[] = [];

//   designationObj: DesignationModel = new DesignationModel();

//   constructor(private masterSrv: Master) {}

//   ngOnInit(): void {
//     this.getDepartments();
//     this.getAllDesignation();
//   }

//   // Get Department List
//   getDepartments() {
//     this.masterSrv.getAllDepart().subscribe((res: any) => {
//       this.departmentList = res.data;
//     })
//   }

//   // Get Designation List
//   getAllDesignation() {
//     this.masterSrv.getAllDesignations().subscribe((res: any) => {
//       this.designationList = res.data;
//     })
//   }

//   // Save Designation
//   // saveDesignation() {
//   //   this.masterSrv.saveDesignation(this.designationObj).subscribe((res:any)=>{
//   //     alert("Designation Saved Successfully");
//   //     this.getAllDesignation();
//   //     this.resetForm();
//   //   })
//   // }

//   saveDesignation() {
//   this.masterSrv.saveDesignation(this.designationObj).subscribe((res:any)=>{
//     alert("Designation Saved Successfully");
//     this.getAllDesignation();
//     this.resetForm();
//   });
// }

//   // Edit
//   editDesignation(item:any){
//     this.designationObj = {...item};
//   }

//   // Delete
//   deleteDesignation(index:number){

//     const id = this.designationList[index].designationId;

//     if(confirm("Are you sure to delete?")){
//       this.masterSrv.deleteDesignation(id).subscribe((res:any)=>{
//         alert("Deleted Successfully");
//         this.getAllDesignation();
//       })
//     }
//   }

//   // Reset Form
//   resetForm(){
//     this.designationObj = new DesignationModel();
//   }

// }


// New

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Master } from '../../services/master';
import { DesignationModel } from '../../Models/Designation.model';
import { DepartmentModel } from '../../Models/Department.model';
@Component({
  selector: 'app-designation',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './designation.html',
  styleUrls: ['./designation.css']
})
export class Designation implements OnInit {

  departmentList:any[]=[];
  designationList:any[]=[];

  designationObj:DesignationModel=new DesignationModel();

  constructor(private masterSrv:Master){}

  ngOnInit(): void {
    // load departments first so we can annotate designations with names
    this.getDepartments();
  }

  // Get Departments
  getDepartments(){
    this.masterSrv.getAllDepart().subscribe({
      next: (res:any) => {
        // department API returns list directly
        this.departmentList = res;        // once departments are there, load designations
        this.getAllDesignation();      },
      error: (err:any) => {
        console.error('Failed to load departments', err);
      }
    });
  }

  // Get Designations
  getAllDesignation(){
    this.masterSrv.getAllDesignations().subscribe({
      next: (res:any) => {
        console.log('designations API response', res);
        const list = res?.data ?? res;
        // normalise casing and ensure required fields exist
        this.designationList = list.map((d: any) => {
          const designationId = d.designationId ?? d.designationid ?? 0;
          const departmentId = d.departmentId ?? d.departmentid ?? 0;
          const designationName = d.designationName ?? d.designationname ?? '';
          const departmentName =
            this.departmentList.find(dep => dep.departmentid === departmentId)?.departmentName || '';
          return { designationId, departmentId, designationName, departmentName };
        });
        console.log('mapped designations', this.designationList);
      },
      error: (err:any) => {
        console.error('Failed to load designations', err);
      }
    });
  }

  // Save / Update
  saveDesignation(){
    console.log('saveDesignation called', this.designationObj);

    if(this.designationObj.designationId==0){
      this.masterSrv.saveDesignation(this.designationObj).subscribe({
        next: (res:any) => {
          console.log('save response', res);
          // after saving, maybe server returns updated list or id
          console.log('designationObj after save', this.designationObj);
          alert("Designation Saved Successfully");
          this.getAllDesignation();
          this.resetForm();
        },
        error: (err:any) => {
          console.error('saveDesignation failed', err);
          alert('Failed to save designation');
        }
      });
    }else{
      this.masterSrv.updateDesignation(this.designationObj).subscribe({
        next: (res:any) => {
          console.log('update response', res);
          console.log('designationObj after update', this.designationObj);
          alert("Designation Updated Successfully");          this.getAllDesignation();
          this.resetForm();
        },
        error: (err:any) => {
          console.error('updateDesignation failed', err);
          alert('Failed to update designation');
        }
      });
    }
  }

  // Edit
  editDesignation(item:any){
    this.designationObj={...item}
  }

  // Delete
  deleteDesignation(id:number){

    if(confirm("Are you sure to delete?")){

      this.masterSrv.deleteDesignation(id).subscribe((res:any)=>{
        alert("Deleted Successfully");
        this.getAllDesignation();
      })

    }

  }

  // Reset
  resetForm(){
    this.designationObj=new DesignationModel();
  }

}