import { Component, Service } from '@angular/core';
import { StudentService } from '../student-service';
import {Student} from '../Student';
import { NotificationService } from '../notification';

@Component({
  selector: 'app-student-list',
  imports: [],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList
 {

  
  constructor(public stdList:StudentService ,public notify:NotificationService)
  {
    
 

}

deleteStudent(id: number) {

  this.stdList.deleteStudent(id);
  this.notify.show("Student deleted Successfully");

}
  
 }
