import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CustomerPrebookingComponent } from './customer-prebooking-component/customer-prebooking-component';
import { SalesRepLoginComponent } from './sales-rep-login/sales-rep-login';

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
    path: 'sales-rep-login',
    component: SalesRepLoginComponent
  },

  {
    path: '**',
    redirectTo: ''
  }
    
];
