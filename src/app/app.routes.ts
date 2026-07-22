import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { AddStudent } from './add-student/add-student';
import { StudentList } from './student-list/student-list';
import {Search} from './search/search';

export const routes: Routes = [

{
path:'',
redirectTo:'dashboard',
pathMatch:'full'
},

{
path:'dashboard',
component:Dashboard
},

{
path:'add-student',
component:AddStudent
},

{
path:'students',
component:StudentList
}
,
{
    path:'search',
    component:Search
}
];