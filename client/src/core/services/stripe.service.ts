import { inject, resource, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { CartService } from './cart.service';
import { HttpClient } from '@angular/common/http';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { Cart } from '../models/cart.model';

@Service()
export class StripeService {
  private baseUrl = environment.baseUrl;
  private cartService = inject(CartService);
  private http = inject(HttpClient);

  private stripeResource = resource({
    loader: () => loadStripe(environment.stripePublicKey),
  });

  async createOrUpdatePaymentIntent() {
    const cart = this.cartService.cartResource.value();
    if (!cart) throw new Error('Problem with cart');

    const updatedCart = await firstValueFrom(
      this.http.post<Cart>(`${this.baseUrl}/payments/${cart.id}`, {}),
    );
    this.cartService.cartResource.set(updatedCart);
    return updatedCart;
  }
}
