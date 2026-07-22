import { Component } from '@angular/core';
import {  signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../student-service';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {

   constructor(public studentService:StudentService){}

  searchText = signal('');

  filteredStudents = computed(() => {

  return this.studentService.students().filter(student =>

    student.name
      .toLowerCase()
      .includes(this.searchText().toLowerCase())

  );

});

}
