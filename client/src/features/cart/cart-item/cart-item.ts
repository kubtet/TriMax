import { Component, input } from '@angular/core';
import { Item } from '../../../core/models/cart.model';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, MatIcon, CurrencyPipe],
  selector: 'app-cart-item',
  styleUrl: './cart-item.css',
  templateUrl: './cart-item.html',
})
export class CartItem {
  item = input.required<Item>();
}
