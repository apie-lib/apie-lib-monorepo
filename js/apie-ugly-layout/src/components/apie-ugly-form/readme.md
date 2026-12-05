# apie-ugly-form



<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute | Description | Type                                                                         | Default     |
| --------------------------- | --------- | ----------- | ---------------------------------------------------------------------------- | ----------- |
| `initialValue`              | --        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean \| File>; }` | `undefined` |
| `internalState`             | --        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean>; }`         | `{}`        |
| `polymorphicFormDefinition` | --        |             | `string`                                                                     | `undefined` |
| `validationErrors`          | --        |             | `string`                                                                     | `{}`        |
| `value`                     | --        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean \| File>; }` | `{}`        |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Depends on

- apie-form

### Graph
```mermaid
graph TD;
  apie-ugly-form --> apie-form
  apie-form --> apie-single-input
  apie-form --> apie-form-map
  apie-form --> apie-form-select
  apie-form --> apie-render-types
  style apie-ugly-form fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
