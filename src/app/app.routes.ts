import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CustomerPrebookingComponent } from './customer-prebooking-component/customer-prebooking-component';

export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'customer-prebooking',
    component: CustomerPrebookingComponent
  },

  

  {
    path: '**',
    redirectTo: ''
  }
    
];
