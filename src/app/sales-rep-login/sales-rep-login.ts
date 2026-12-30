import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-sales-rep-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales-rep-login.html',
  styleUrl: './sales-rep-login.css'
})
export class SalesRepLoginComponent {

  email: string = '';
  password: string = '';

  showPassword: boolean = false;

  constructor(private http: HttpClient) {}

  login() {

    if (!this.email || !this.password) {
      alert('Please enter email and password');
      return;
    }

    this.http.get(
      'http://localhost:8080/login',
      {
        params: {
          email: this.email,
          password: this.password
        },
        responseType: 'text'
      }
    ).subscribe({

      next: (response) => {
        alert(response);
      },

      error: (error) => {
        alert('Invalid Email or Password');
        console.log(error);
      }

    });

  }
}