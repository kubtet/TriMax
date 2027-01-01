import { Component, inject } from '@angular/core';
import { CheckoutService } from '../../../core/services/checkout.service';
import { CartService } from '../../../core/services/cart.service';
import { MatRadioGroup, MatRadioButton } from '@angular/material/radio';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [MatRadioGroup, MatRadioButton, CurrencyPipe],
  selector: 'app-checkout-delivery',
  styleUrl: './checkout-delivery.css',
  templateUrl: './checkout-delivery.html',
})
export class CheckoutDelivery {
  protected checkoutService = inject(CheckoutService);
  protected cartService = inject(CartService);
}
