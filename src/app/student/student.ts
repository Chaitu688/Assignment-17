import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  templateUrl: './student.html',
  standalone: true,                         
  imports: [FormsModule]  
})
export class StudentComponent {

  name = "Chaitanya";
  age = 20;
  imageUrl = "https://picsum.photos/150";

  message = "";

  showMessage() {
    this.message = "Button Clicked!";
  }
}
