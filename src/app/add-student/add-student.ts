import { Component,Output,EventEmitter } from '@angular/core';
import {Student} from '../Student'
import { FormsModule } from '@angular/forms';
import {StudentService } from '../student-service'

import { NotificationService } from '../notification';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent 

{

constructor(private stdService:StudentService,public notify:NotificationService)
{

}
@Output()
studentAdded = new EventEmitter<void>();

studentName = "";
studentAge = 0;
studentDepartment = "";
studentSemester = 1;
studentEmail = "";
studentPhone = "";


addStudent()
{
  

 const newStudent:Student=
 {
  id:Date.now(),
  name:this.studentName,
  age:this.studentAge,
  department:this.studentDepartment,
  semester:this.studentSemester,
  email:this.studentEmail,
  phone:this.studentPhone

 };

 this.stdService.addStudent(newStudent);
 this.notify.show("Student Added Successfully");
 this.studentAdded.emit();

 this.studentName="";
this.studentAge=0;
this.studentDepartment="";
this.studentSemester=1;
this.studentEmail="";
this.studentPhone="";
 
}
  
  
 

  
}
