import { Component, inject } from '@angular/core';
import { ShopService } from '../../../core/shop.service';
import { MatDivider } from '@angular/material/divider';
import { MatSelectionList, MatListOption } from '@angular/material/list';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [MatDivider, MatSelectionList, MatListOption, MatButton],
  selector: 'app-filters-dialog',
  styleUrl: './filters-dialog.css',
  templateUrl: './filters-dialog.html',
})
export class FiltersDialog {
  protected shopService = inject(ShopService);
}
