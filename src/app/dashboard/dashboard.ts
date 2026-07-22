import { Component } from '@angular/core';
import { StudentService } from '../student-service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(public stdService: StudentService) {}

}