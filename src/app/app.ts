import { Component } from '@angular/core';

import { CarsListComponent } from './cars-list/cars-list.component';
import { MOCK_USERS } from './cars-list/utils/cars-list.mocks';
import { User } from './cars-list/utils/cars-list.models';

@Component({
  selector: 'app-root',
  imports: [CarsListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly users = MOCK_USERS;
  user: User = this.users[0];

  selectUser(user: User): void {
    this.user = user;
  }
}
