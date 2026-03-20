import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartmentModel } from '../Models/Department.model';
import { DesignationModel } from '../Models/Designation.model';

@Injectable({
  providedIn: 'root',
})
export class Master {
  apiUrl: string = "https://localhost:7209/api";
http = inject(HttpClient);
 getAllDepart() {
   return this.http.get(this.apiUrl + "/DepartmentMaster/GetAllDepartment");
 } 

 saveDept(deptObj:DepartmentModel){
  return this.http.post(this.apiUrl + "/DepartmentMaster/AddDepartment",deptObj);
 }

 updateDept(deptObj:DepartmentModel){
  return this.http.put(this.apiUrl + "/DepartmentMaster/UpdateDepartment",deptObj);
 }
 deleteDept(deptId:number){
  return this.http.delete(this.apiUrl + "/DepartmentMaster/DeleteDepartment?deptId="+deptId);
 }


 getAllDesignations() {
    return this.http.get(this.apiUrl + "/DesignationMaster/GetAllDesignations");
  }

  saveDesignation(designationObj: DesignationModel) {
    return this.http.post(this.apiUrl + "/DesignationMaster/AddDesignation", designationObj);
  }

  updateDesignation(designationObj: DesignationModel) {
    return this.http.put(this.apiUrl + "/DesignationMaster/UpdateDesignation", designationObj);
  }

  deleteDesignation(designationId: number) {
    return this.http.delete(this.apiUrl + "/DesignationMaster/DeleteDesignation?designationId=" + designationId);
  }

 
}
