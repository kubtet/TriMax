import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { SnackbarService } from '../services/snackbar.service';
import { toObservable } from '@angular/core/rxjs-interop';
import { firstValueFrom, filter } from 'rxjs';

export const emptyCartGuard: CanActivateFn = async () => {
  const cartService = inject(CartService);
  const snackbar = inject(SnackbarService);
  const router = inject(Router);

  const isLoading$ = toObservable(cartService.cartResource.isLoading);
  await firstValueFrom(isLoading$.pipe(filter((isLoading) => !isLoading)));

  const cart = cartService.cartResource.value();

  if (!cart || cart.items.length === 0) {
    snackbar.error('Your cart is empty!');
    return new RedirectCommand(router.parseUrl('/cart'));
  }

  return true;
};
