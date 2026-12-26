# apie-ionic-form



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

- ion-card
- ion-card-content
- apie-form
- ion-row
- ion-col
- ion-note
- ion-grid
- ion-toggle
- ion-input
- ion-icon
- ion-input-password-toggle
- ion-textarea
- ion-select
- ion-select-option
- ion-button
- ion-list
- ion-item
- ion-content
- ion-spinner
- ion-label
- apie-markdown-render

### Graph
```mermaid
graph TD;
  apie-ionic-form --> ion-card
  apie-ionic-form --> ion-card-content
  apie-ionic-form --> apie-form
  apie-ionic-form --> ion-row
  apie-ionic-form --> ion-col
  apie-ionic-form --> ion-note
  apie-ionic-form --> ion-grid
  apie-ionic-form --> ion-toggle
  apie-ionic-form --> ion-input
  apie-ionic-form --> ion-icon
  apie-ionic-form --> ion-input-password-toggle
  apie-ionic-form --> ion-textarea
  apie-ionic-form --> ion-select
  apie-ionic-form --> ion-select-option
  apie-ionic-form --> ion-button
  apie-ionic-form --> ion-list
  apie-ionic-form --> ion-item
  apie-ionic-form --> ion-content
  apie-ionic-form --> ion-spinner
  apie-ionic-form --> ion-label
  apie-ionic-form --> apie-markdown-render
  ion-card --> ion-ripple-effect
  apie-form --> apie-single-input
  apie-form --> apie-form-map
  apie-form --> apie-form-select
  apie-form --> apie-render-types
  ion-toggle --> ion-icon
  ion-input --> ion-icon
  ion-input-password-toggle --> ion-button
  ion-input-password-toggle --> ion-icon
  ion-button --> ion-ripple-effect
  ion-select --> ion-select-popover
  ion-select --> ion-popover
  ion-select --> ion-action-sheet
  ion-select --> ion-alert
  ion-select --> ion-icon
  ion-select-popover --> ion-item
  ion-select-popover --> ion-checkbox
  ion-select-popover --> ion-radio-group
  ion-select-popover --> ion-radio
  ion-select-popover --> ion-list
  ion-select-popover --> ion-list-header
  ion-select-popover --> ion-label
  ion-item --> ion-icon
  ion-item --> ion-ripple-effect
  ion-popover --> ion-backdrop
  ion-action-sheet --> ion-backdrop
  ion-action-sheet --> ion-icon
  ion-action-sheet --> ion-ripple-effect
  ion-alert --> ion-ripple-effect
  ion-alert --> ion-backdrop
  style apie-ionic-form fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
