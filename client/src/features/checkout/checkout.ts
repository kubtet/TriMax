import { afterRenderEffect, Component, inject } from '@angular/core';
import { OrderSummary } from '../orders/order-summary/order-summary';
import { MatStepper, MatStep, MatStepperNext } from '@angular/material/stepper';
import { StripeService } from '../../core/services/stripe.service';
import { MatAnchor, MatButton } from '@angular/material/button';

@Component({
  imports: [MatStepper, OrderSummary, MatStep, MatAnchor, MatButton, MatStepperNext],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  private stripeService = inject(StripeService);

  constructor() {
    afterRenderEffect(() => {
      const addressElement = this.stripeService.addressElementResource.value();
      if (addressElement) addressElement.mount('#address-element');
    })
  }
}
