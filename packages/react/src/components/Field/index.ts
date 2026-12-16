// Namespace export gives the compound API (`Field.Root`, `Field.Label`...) while each
// part stays an individual export, which keeps it usable from React Server Components.
export * as Field from './index.parts';
export type {
  FieldRootProps,
  FieldLabelProps,
  FieldDescriptionProps,
  FieldErrorProps,
} from './Field';
