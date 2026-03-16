import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BrandedView } from '../branded-component.decorator';
import { CarsListBaseDirective } from '../cars-list.base';
import { Brand } from '../utils/cars-list.models';

@BrandedView({
  feature: 'cars-list',
  brand: Brand.MERCEDES,
})
@Component({
  selector: 'app-cars-list-mercedes',
  imports: [CurrencyPipe],
  templateUrl: './cars-list-mercedes.component.html',
  styleUrls: ['../cars-list.shared.css', './cars-list-mercedes.component.css'],
})
export class CarsListMercedesComponent extends CarsListBaseDirective {
  override readonly viewModeLabel = 'grid 2x2';
}
