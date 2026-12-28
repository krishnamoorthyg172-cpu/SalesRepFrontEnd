
import { Component } from '@angular/core';

// Step 1: Import CommonModule
import { CommonModule } from '@angular/common';

// Step 2: Import FormsModule
import { FormsModule } from '@angular/forms';

// Step 3: Import RouterLink
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,

  // Step 4: Register all required modules
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {

  companyName = 'SalesPro Management';

  productAmount: number = 50000;

  commissionRate: number = 5;

  // Commission calculation
  get commissionAmount(): number {
    return (this.productAmount * this.commissionRate) / 100;
  }

  // Total amount
  get totalAmount(): number {
    return this.productAmount + this.commissionAmount;
  }

  // Product details
  products = [
    {
      name: 'Premium Product',
      description: 'High-quality products for customers.',
      price: 30000,
      icon: '⭐'
    },
    {
      name: 'Business Product',
      description: 'Reliable business solutions.',
      price: 50000,
      icon: '💼'
    },
    {
      name: 'Enterprise Product',
      description: 'Advanced enterprise solutions.',
      price: 75000,
      icon: '🏢'
    }
  ];

}
