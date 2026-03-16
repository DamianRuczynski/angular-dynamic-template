export enum Brand {
  OPEL = 'Brand.OPEL',
  BMW = 'Brand.BMW',
  MERCEDES = 'Brand.MERCEDES'
}

export type User = {
  id: number;
  name: string;
  brand: Brand;
};

export type Car = {
  id: number;
  name: string;
  year: number;
  price: number;
  countryOfOrigin: string;
};

export type SortDirection = 'asc' | 'desc';

export const BRAND_LABELS: Record<Brand, string> = {
  [Brand.OPEL]: 'Opel',
  [Brand.BMW]: 'BMW',
  [Brand.MERCEDES]: 'Mercedes'
};
