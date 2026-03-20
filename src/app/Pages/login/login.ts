import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
loginObj:any={
  email:'',
  contactNo:'' 


};


http=inject(HttpClient);
  router: any = inject(Router);
onLogin(){
  this.http.post(
    'https://localhost:7209/api/EmployeeMaster/login',
    this.loginObj
  ).subscribe({
    next:(res:any)=>{

      console.log("Success:",res);

      if (res) {
        localStorage.setItem('empLoginUser', JSON.stringify(res));
        this.router.navigate(['/dashboard']);
      }
    },
    error:(err:any)=>{
      console.log("Error:",err);
    }
  })
}
}
