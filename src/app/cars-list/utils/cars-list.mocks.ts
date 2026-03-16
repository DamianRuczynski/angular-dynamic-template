import { Brand, Car, User } from './cars-list.models';

export const MOCK_USERS: readonly User[] = [
  {
    id: 1,
    name: 'Alicja Nowak',
    brand: Brand.OPEL,
  },
  {
    id: 2,
    name: 'Marek Zielinski',
    brand: Brand.BMW,
  },
  {
    id: 3,
    name: 'Julia Kowalska',
    brand: Brand.MERCEDES,
  },
];

export const MOCK_CARS_BY_BRAND: Record<Brand, readonly Car[]> = {
  [Brand.OPEL]: [
    {
      id: 101,
      name: 'Opel Astra GS',
      year: 2023,
      price: 104900,
      countryOfOrigin: 'Polska',
    },
    {
      id: 102,
      name: 'Opel Corsa Elegance',
      year: 2022,
      price: 78900,
      countryOfOrigin: 'Hiszpania',
    },
    {
      id: 103,
      name: 'Opel Grandland Ultimate',
      year: 2024,
      price: 154500,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 104,
      name: 'Opel Insignia Sports Tourer',
      year: 2021,
      price: 119000,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 105,
      name: 'Opel Mokka Electric',
      year: 2024,
      price: 146000,
      countryOfOrigin: 'Francja',
    },
  ],
  [Brand.BMW]: [
    {
      id: 201,
      name: 'BMW 320i Touring',
      year: 2023,
      price: 219900,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 202,
      name: 'BMW i4 eDrive40',
      year: 2024,
      price: 289000,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 203,
      name: 'BMW M2 Coupe',
      year: 2024,
      price: 372500,
      countryOfOrigin: 'Meksyk',
    },
    {
      id: 204,
      name: 'BMW X1 xDrive23i',
      year: 2023,
      price: 199900,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 205,
      name: 'BMW X5 xDrive50e',
      year: 2025,
      price: 428000,
      countryOfOrigin: 'USA',
    },
  ],
  [Brand.MERCEDES]: [
    {
      id: 301,
      name: 'Mercedes A 200',
      year: 2023,
      price: 181500,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 302,
      name: 'Mercedes C 300e',
      year: 2024,
      price: 276000,
      countryOfOrigin: 'RPA',
    },
    {
      id: 303,
      name: 'Mercedes E 220 d',
      year: 2025,
      price: 318400,
      countryOfOrigin: 'Niemcy',
    },
    {
      id: 304,
      name: 'Mercedes EQE SUV',
      year: 2024,
      price: 409900,
      countryOfOrigin: 'USA',
    },
    {
      id: 305,
      name: 'Mercedes GLC 300',
      year: 2024,
      price: 301900,
      countryOfOrigin: 'Finlandia',
    },
  ],
};
