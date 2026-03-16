import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BrandedView } from '../branded-component.decorator';
import { CarsListBaseDirective } from '../cars-list.base';
import { Brand } from '../utils/cars-list.models';

@BrandedView({
  feature: 'cars-list',
  brand: Brand.BMW,
})
@Component({
  selector: 'app-cars-list-bmw',
  imports: [CurrencyPipe],
  templateUrl: './cars-list-bmw.component.html',
  styleUrls: ['../cars-list.shared.css', './cars-list-bmw.component.css'],
})
export class CarsListBmwComponent extends CarsListBaseDirective {
  override readonly viewModeLabel = 'tabela';
}
