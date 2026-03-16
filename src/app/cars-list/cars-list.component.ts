import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { BrandedComponent, getBrandedStrategies } from './branded-component.decorator';

import { CarsListBmwComponent } from './bmw/cars-list-bmw.component';
import { CarsListBaseDirective } from './cars-list.base';
import { CarsListMercedesComponent } from './mercedes/cars-list-mercedes.component';
import { CarsListOpelComponent } from './opel/cars-list-opel.component';
import { Brand, User } from './utils/cars-list.models';

/** Here all the meat of decorator based solution,
 * we define additional decorator to the host component and ensure branding by type specific brands map
 */
@BrandedComponent<CarsListBaseDirective>({
  feature: 'cars-list',
  strategies: {
    [Brand.OPEL]: CarsListOpelComponent,
    [Brand.BMW]: CarsListBmwComponent,
    [Brand.MERCEDES]: CarsListMercedesComponent,
  },
})
@Component({
  selector: 'app-cars-list',
  imports: [NgComponentOutlet],
  templateUrl: './cars-list.component.html',
  styleUrl: './cars-list.component.css',
})
export class CarsListComponent {
  readonly user = input.required<User>();
  private readonly strategies = getBrandedStrategies<CarsListBaseDirective>(CarsListComponent);

  readonly strategyComponent = computed(() => {
    return this.strategies[this.user().brand];
  });

  readonly strategyInputs = computed(() => ({
    user: this.user(),
  }));
}
