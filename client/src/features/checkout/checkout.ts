import { afterRenderEffect, Component, computed, inject, signal } from '@angular/core';
import { OrderSummary } from '../orders/order-summary/order-summary';
import { MatStepper, MatStep, MatStepperNext, MatStepperPrevious } from '@angular/material/stepper';
import { StripeService } from '../../core/services/stripe.service';
import { MatAnchor, MatButton } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { AccountService } from '../../core/services/account.service';
import { firstValueFrom } from 'rxjs';
import { Address } from '../../core/models/user.model';
import { CheckoutDelivery } from './checkout-delivery/checkout-delivery';
import { RouterLink } from '@angular/router';
import { CheckoutReview } from './checkout-review/checkout-review';
import { CartService } from '../../core/services/cart.service';
import { CurrencyPipe } from '@angular/common';
import { SnackbarService } from '../../core/services/snackbar.service';

enum CheckoutStep {
  Address,
  Delivery,
  Payment,
  Review,
}

@Component({
  imports: [
    MatStepper,
    OrderSummary,
    MatStep,
    MatAnchor,
    MatButton,
    MatStepperNext,
    MatCheckbox,
    CheckoutDelivery,
    RouterLink,
    MatStepperPrevious,
    CheckoutReview,
    CurrencyPipe,
  ],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  private stripeService = inject(StripeService);
  private accountService = inject(AccountService);
  protected saveAddress = signal(false);
  protected cartService = inject(CartService);
  private snackbar = inject(SnackbarService);
  protected addressComplete = signal(false);
  protected deliveryComplete = signal(false);
  protected paymentComplete = signal(false);

  protected checkoutComplete = computed(() => {
    return this.addressComplete() && this.deliveryComplete() && this.paymentComplete();
  });

  constructor() {
    afterRenderEffect(() => {
      const addressElement = this.stripeService.addressElementResource.value();
      if (addressElement) {
        addressElement.mount('#address-element');
        addressElement.on('change', (event) => this.addressComplete.set(event.complete));
      }

      const paymentElement = this.stripeService.paymentElementResource.value();
      if (paymentElement) {
        paymentElement.mount('#payment-element');
        paymentElement.on('change', (event) => this.paymentComplete.set(event.complete));
      }
    });
  }

  async onStepChange(event: StepperSelectionEvent) {
    if (event.selectedIndex === CheckoutStep.Delivery) {
      if (this.saveAddress()) {
        const address = await this.getAddressFromStripeAddress();
        address && void firstValueFrom(this.accountService.updateAddress(address));
      }
    }
    if (event.selectedIndex === CheckoutStep.Review) {
      const result = await this.stripeService.createConfirmationToken();
      if (result?.error) this.snackbar.error(result.error.message ?? 'Payment details invalid');
    }
  }

  private async getAddressFromStripeAddress(): Promise<Address | null> {
    const addressElement = this.stripeService.addressElementResource.value();
    const result = await addressElement?.getValue();
    const address = result?.value.address;
    if (address) {
      return {
        line1: address.line1,
        line2: address.line2 || undefined,
        city: address.city,
        state: address.state,
        country: address.country,
        postalCode: address.postal_code,
      };
    } else return null;
  }
}
