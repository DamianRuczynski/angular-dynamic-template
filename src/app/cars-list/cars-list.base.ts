import { Directive, Input, OnChanges, SimpleChanges, computed, signal } from '@angular/core';

import { MOCK_CARS_BY_BRAND } from './utils/cars-list.mocks';
import { BRAND_LABELS, Brand, Car, SortDirection, User } from './utils/cars-list.models';

const cloneCars = (cars: readonly Car[]): Car[] => cars.map((car) => ({ ...car }));

/*
 Nothing interesting here inly mock logic to show that all components share equal functionality
*/
@Directive()
export abstract class CarsListBaseDirective implements OnChanges {
  @Input({ required: true }) user!: User;

  abstract readonly viewModeLabel: string;

  readonly cars = signal<Car[]>([]);
  readonly sortDirection = signal<SortDirection>('asc');
  readonly currentStatus = signal('');
  readonly sortedCars = computed(() => {
    const direction = this.sortDirection();

    return [...this.cars()].sort((left, right) => {
      const comparison = left.name.localeCompare(right.name, 'pl', {
        sensitivity: 'base',
      });

      return direction === 'asc' ? comparison : comparison * -1;
    });
  });

  get currentBrand(): Brand {
    return this.user.brand;
  }

  get brandLabel(): string {
    return BRAND_LABELS[this.currentBrand];
  }

  get totalCars(): number {
    return this.cars().length;
  }

  get sortDirectionLabel(): string {
    return this.sortDirection() === 'asc' ? 'rosnaco' : 'malejaco';
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['user']) {
      this.resetState();
    }
  }

  refreshList(): void {
    this.cars.set(this.createInitialCars());
    this.sortDirection.set('asc');
    this.currentStatus.set(`Przywrocono oryginalna liste ${this.brandLabel} z mocka.`);
  }

  changeSortDirection(): void {
    const nextDirection = this.sortDirection() === 'asc' ? 'desc' : 'asc';

    this.sortDirection.set(nextDirection);
    this.currentStatus.set(
      `Sortowanie dla ${this.brandLabel} ustawiono na ${nextDirection === 'asc' ? 'rosnaco' : 'malejaco'}.`,
    );
  }

  addNewCar(): void {
    const currentCars = this.cars();
    const newCar = this.buildNextMockCar(currentCars);

    this.cars.set([...currentCars, newCar]);
    this.currentStatus.set(`Dodano nowy mockowy pojazd: ${newCar.name}.`);
  }

  editCar(carId: number): void {
    let updatedCarName = '';

    this.cars.update((currentCars) =>
      currentCars.map((car) => {
        if (car.id !== carId) {
          return car;
        }

        const editedCar: Car = {
          ...car,
          name: car.name.includes('Edition') ? car.name : `${car.name} Edition`,
          year: Math.min(car.year + 1, 2026),
          price: car.price + 3500,
        };

        updatedCarName = editedCar.name;

        return editedCar;
      }),
    );

    this.currentStatus.set(`Edytowano pojazd: ${updatedCarName}.`);
  }

  deleteCar(carId: number): void {
    const deletedCar = this.cars().find((car) => car.id === carId);

    this.cars.update((currentCars) => currentCars.filter((car) => car.id !== carId));
    this.currentStatus.set(
      deletedCar
        ? `Usunieto pojazd: ${deletedCar.name}.`
        : `Usunieto pojazd z listy ${this.brandLabel}.`,
    );
  }

  protected resetState(): void {
    this.cars.set(this.createInitialCars());
    this.sortDirection.set('asc');
    this.currentStatus.set(
      `Widok ${this.brandLabel} gotowy. Dane pochodza z mocka i mozna je modyfikowac lokalnie.`,
    );
  }

  protected createInitialCars(): Car[] {
    return cloneCars(MOCK_CARS_BY_BRAND[this.currentBrand]);
  }

  protected buildNextMockCar(currentCars: Car[]): Car {
    const nextId = currentCars.reduce((maxId, car) => Math.max(maxId, car.id), 0) + 1;
    const sequence = currentCars.length + 1;

    switch (this.currentBrand) {
      case Brand.OPEL:
        return {
          id: nextId,
          name: `Opel Vizor Concept ${sequence}`,
          year: 2026,
          price: 112000 + sequence * 2500,
          countryOfOrigin: 'Niemcy',
        };
      case Brand.BMW:
        return {
          id: nextId,
          name: `BMW Neue Klasse ${sequence}`,
          year: 2026,
          price: 258000 + sequence * 4000,
          countryOfOrigin: 'Niemcy',
        };
      case Brand.MERCEDES:
        return {
          id: nextId,
          name: `Mercedes Vision Star ${sequence}`,
          year: 2026,
          price: 295000 + sequence * 4500,
          countryOfOrigin: 'Niemcy',
        };
    }

    throw new Error(`Unsupported brand: ${this.currentBrand}`);
  }
}
