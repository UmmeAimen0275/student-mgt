import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AddStudent } from '../add-student/add-student';
@Component({
  selector: 'app-student-dialog',
 imports:[AddStudent],
  templateUrl: './student-dialog.html',
  styleUrl: './student-dialog.css',
})
export class StudentDialog 

{

@Input() isOpen=false;//This variable will receive data from its parent.

@Output() close=new EventEmitter<void>();

  closeDialog(){

    this.close.emit();

  }
}
