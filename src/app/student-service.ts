import { Injectable, signal } from '@angular/core';
import { Student } from './Student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  students = signal<Student[]>([]);

  addStudent(newStudent: Student) {
    this.students.update(currentStudents => [
      ...currentStudents,
      newStudent
    ]);
  }

  deleteStudent(id: number) {

  this.students.update(currentStudents =>
    currentStudents.filter(student => student.id !== id)
  );

}

getDepartmentCount() {

  const departments = this.students().map(s => s.department);

  return new Set(departments).size;

}
getHighestSemester() {

  if(this.students().length===0)

    return 0;

  return Math.max(...this.students().map(s=>s.semester));

}

}