
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
  gender: string;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {
  students: Student[] = [];

  student: Student = this.emptyStudent();

  searchText = '';
  editingId: number | null = null;

  courses = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Mechanical',
    'Civil'
  ];

  constructor() {
    this.loadStudents();
  }

  emptyStudent(): Student {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      course: '',
      gender: ''
    };
  }

  loadStudents() {
    const saved = localStorage.getItem('students');

    if (saved) {
      this.students = JSON.parse(saved);
    }
  }

  saveStudents() {
    localStorage.setItem(
      'students',
      JSON.stringify(this.students)
    );
  }

  registerStudent() {
    if (this.editingId !== null) {
      this.students = this.students.map(s =>
        s.id === this.editingId
          ? { ...this.student, id: this.editingId }
          : s
      );
    } else {
      const newStudent = {
        ...this.student,
        id: Date.now()
      };

      this.students.push(newStudent);
    }

    this.saveStudents();
    this.resetForm();
  }

  editStudent(student: Student) {
    this.student = { ...student };
    this.editingId = student.id;
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.students = this.students.filter(s => s.id !== id);
      this.saveStudents();

      if (this.editingId === id) {
        this.resetForm();
      }
    }
  }

  resetForm() {
    this.student = this.emptyStudent();
    this.editingId = null;
  }

  get filteredStudents(): Student[] {
    const search = this.searchText.toLowerCase().trim();

    return this.students.filter(s =>
      s.name.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }
}
