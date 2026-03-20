import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeModel } from '../Models/Employee.Model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
 apiUrl: string = "https://localhost:7209/api";
  http=inject(HttpClient);
  saveEmployee(obj:EmployeeModel) {
    return this.http.post(this.apiUrl + "/EmployeeMaster", obj);
  } 
getAllEmployee(): Observable<EmployeeModel[]> {
  return this.http.get<EmployeeModel[]>(this.apiUrl + "/EmployeeMaster");
}


}

