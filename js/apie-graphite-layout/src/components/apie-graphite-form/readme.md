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

- apie-form
- gr-checkbox
- [apie-graphite-validation-error](../apie-graphite-validation-error)
- gr-input
- gr-textarea
- apie-file-preview
- gr-select
- gr-menu-item
- gr-button
- gr-field-group
- apie-markdown-render

### Graph
```mermaid
graph TD;
  apie-graphite-form --> apie-form
  apie-graphite-form --> gr-checkbox
  apie-graphite-form --> apie-graphite-validation-error
  apie-graphite-form --> gr-input
  apie-graphite-form --> gr-textarea
  apie-graphite-form --> apie-file-preview
  apie-graphite-form --> gr-select
  apie-graphite-form --> gr-menu-item
  apie-graphite-form --> gr-button
  apie-graphite-form --> gr-field-group
  apie-graphite-form --> apie-markdown-render
  apie-form --> apie-single-input
  apie-form --> apie-form-map
  apie-form --> apie-form-select
  apie-form --> apie-render-types
  apie-file-preview --> apie-image-preview
  apie-file-preview --> apie-html-preview
  apie-file-preview --> apie-pdf-preview
  apie-file-preview --> apie-txt-preview
  apie-file-preview --> apie-json-preview
  apie-file-preview --> apie-docx-preview
  apie-file-preview --> apie-midi-preview
  apie-file-preview --> apie-audio-preview
  apie-file-preview --> apie-font-preview
  apie-file-preview --> apie-3ds-preview
  apie-file-preview --> apie-archive-preview
  apie-file-preview --> apie-markdown-preview
  apie-file-preview --> apie-code-preview
  apie-file-preview --> apie-xlsx-preview
  apie-markdown-preview --> apie-markdown-render
  gr-select --> gr-tag
  gr-select --> gr-dropdown
  gr-select --> gr-menu
  gr-tag --> gr-button
  gr-button --> gr-spinner
  style apie-graphite-form fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
