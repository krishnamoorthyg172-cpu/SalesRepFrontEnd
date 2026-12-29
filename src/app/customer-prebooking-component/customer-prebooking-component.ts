
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-customer-prebooking',
  standalone: true,
  imports: [FormsModule],
  templateUrl:  './customer-prebooking-component.html',
  styleUrl: './customer-prebooking-component.css'
})
export class CustomerPrebookingComponent {
 message: string = '';
  customer = {

    customerName: '',
    mobileNumber: '',
    email: '',
    productId: 0,
    productName: '',
    quantity: 0,
    bookingDate: '',
    expectedDeliveryDate: '',
    description: '',
    feedback: ''
    

  };

  constructor(private http: HttpClient) {}

  saveCustomer() {

    this.http.post(
      'https://salesrepbackend-4.onrender.com/addCustomerPrebooking',
      this.customer
    ).subscribe(response => {

      alert('Customer Pre-Booking Successfully!');

      console.log(response);

    });

  }

}