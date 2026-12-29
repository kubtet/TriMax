import { inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';
import { Cart } from '../models/cart.model';

@Service()
export class CartService {
  private baseUrl = environment.baseUrl;
  private http = inject(HttpClient);

  private cartId = signal<string | null>(localStorage.getItem('cart_id'));

  cartResource = httpResource<Cart>(() =>
    this.cartId() ? `${this.baseUrl}/cart?id=${this.cartId()}` : undefined,
  );

  setCart(cart: Cart) {
    this.http.post<Cart>(`${this.baseUrl}/cart`, cart).subscribe({
      next: (cart) => {
        this.cartId.set(cart.id);
        this.cartResource.set(cart);
      },
    });
  }
}
