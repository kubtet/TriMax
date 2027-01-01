import { Component } from '@angular/core';
import { OrderSummary } from '../orders/order-summary/order-summary';
import { MatStepper, MatStep } from '@angular/material/stepper';

@Component({
  imports: [MatStepper, OrderSummary, MatStep],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {}
