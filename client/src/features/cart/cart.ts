import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from './cart-item/cart-item';

@Component({
  imports: [CartItem],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  protected cartService = inject(CartService);
}
