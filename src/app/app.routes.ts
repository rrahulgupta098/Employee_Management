import { Routes } from '@angular/router';
import { Login } from './Pages/login/login';
import { Header } from './Pages/header/header';
import { Dashboard } from './Pages/dashboard/dashboard';
import { EmployeeForm } from './Pages/employee-form/employee-form';
import { EmployeeList } from './Pages/employee-list/employee-list';
import { Department } from './Pages/department/department';
import { Designation } from './Pages/designation/designation';
import { Settings } from './Pages/settings/settings';

export const routes: Routes = [

    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login'
    },
    {
        path:'login',
        component:Login
    },
    {
        path: '',
        component: Header,
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'new-employee',
                component: EmployeeForm
            },
            {
                path: 'employee-list',
                component: EmployeeList
            },
            {
                path: 'department',
                component: Department
            },
            {
                path: 'designation',
                component: Designation
            },
            {
                path: 'settings',
                component: Settings
            }
        ]
    }

];
