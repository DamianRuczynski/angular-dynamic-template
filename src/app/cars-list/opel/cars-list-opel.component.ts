import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BrandedView } from '../branded-component.decorator';
import { CarsListBaseDirective } from '../cars-list.base';
import { Brand } from '../utils/cars-list.models';

@BrandedView({
  feature: 'cars-list',
  brand: Brand.OPEL,
})
@Component({
  selector: 'app-cars-list-opel',
  imports: [CurrencyPipe],
  templateUrl: './cars-list-opel.component.html',
  styleUrls: ['../cars-list.shared.css', './cars-list-opel.component.css'],
})
export class CarsListOpelComponent extends CarsListBaseDirective {
  override readonly viewModeLabel = 'lista';
}
