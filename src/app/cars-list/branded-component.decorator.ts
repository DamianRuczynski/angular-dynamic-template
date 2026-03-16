import { Type } from '@angular/core';

import { Brand } from './utils/cars-list.models';

const BRANDED_VIEW_METADATA = Symbol('BRANDED_VIEW_METADATA');
const BRANDED_COMPONENT_METADATA = Symbol('BRANDED_COMPONENT_METADATA');

export type BrandedViewMetadata = {
  feature: string;
  brand: Brand;
};

export type BrandedViewType<T = unknown> = Type<T> & {
  [BRANDED_VIEW_METADATA]?: BrandedViewMetadata;
};

export type BrandedComponentMetadata<T = unknown> = {
  feature: string;
  strategies: Record<Brand, BrandedViewType<T>>;
};

export type BrandedComponentType<T = unknown> = Type<unknown> & {
  [BRANDED_COMPONENT_METADATA]?: BrandedComponentMetadata<T>;
};

export function BrandedView(metadata: BrandedViewMetadata) {
  return <T extends Type<unknown>>(target: T): void => {
    Object.defineProperty(target, BRANDED_VIEW_METADATA, {
      configurable: false,
      enumerable: false,
      value: metadata,
      writable: false,
    });
  };
}

export function BrandedComponent<T = unknown>(metadata: BrandedComponentMetadata<T>) {
  validateStrategies(metadata.feature, metadata.strategies);

  return <TComponent extends Type<unknown>>(target: TComponent): void => {
    Object.defineProperty(target, BRANDED_COMPONENT_METADATA, {
      configurable: false,
      enumerable: false,
      value: metadata,
      writable: false,
    });
  };
}

export function getBrandedViewMetadata<T>(
  component: BrandedViewType<T>,
): BrandedViewMetadata | undefined {
  return component[BRANDED_VIEW_METADATA];
}

export function getBrandedComponentMetadata<T>(
  component: BrandedComponentType<T>,
): BrandedComponentMetadata<T> | undefined {
  return component[BRANDED_COMPONENT_METADATA];
}

export function getBrandedStrategies<T>(
  component: BrandedComponentType<T>,
): Record<Brand, BrandedViewType<T>> {
  const metadata = getBrandedComponentMetadata(component);

  if (!metadata) {
    throw new Error('Missing @BrandedComponent metadata on host component.');
  }

  return metadata.strategies;
}

function validateStrategies<T>(
  feature: string,
  strategies: Record<Brand, BrandedViewType<T>>,
): void {
  for (const [brand, strategyComponent] of Object.entries(strategies) as Array<
    [Brand, BrandedViewType<T>]
  >) {
    const metadata = getBrandedViewMetadata(strategyComponent);

    if (!metadata) {
      throw new Error(`Missing @BrandedView metadata for strategy mapped to ${brand}.`);
    }

    if (metadata.feature !== feature || metadata.brand !== brand) {
      throw new Error(
        `Invalid branded strategy registration for ${brand}. Expected feature "${feature}".`,
      );
    }
  }
}
