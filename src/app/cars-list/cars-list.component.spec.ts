import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { MOCK_USERS } from './cars-list.mocks';
import { CarsListComponent } from './cars-list.component';

describe('CarsListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarsListComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('renders Opel list layout for Brand.OPEL', () => {
    const fixture = TestBed.createComponent(CarsListComponent);

    fixture.componentRef.setInput('user', MOCK_USERS[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.cars-list--opel')).not.toBeNull();
  });

  it('renders BMW table layout for Brand.BMW', () => {
    const fixture = TestBed.createComponent(CarsListComponent);

    fixture.componentRef.setInput('user', MOCK_USERS[1]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.cars-table')).not.toBeNull();
  });

  it('renders Mercedes grid layout for Brand.MERCEDES', () => {
    const fixture = TestBed.createComponent(CarsListComponent);

    fixture.componentRef.setInput('user', MOCK_USERS[2]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.cars-grid')).not.toBeNull();
  });
});
