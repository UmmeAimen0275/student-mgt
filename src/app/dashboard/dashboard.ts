import { Component } from '@angular/core';
import { StudentService } from '../student-service';
import { StudentDialog } from '../student-dialog/student-dialog';

@Component({
  selector: 'app-dashboard',
  imports:  [StudentDialog],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(public stdService: StudentService) {


  }

  showDialog=false;

  openDialog()
  {
  this.showDialog=true;
  }

  closeDialog()
  {
    this.showDialog=false;
  }

}