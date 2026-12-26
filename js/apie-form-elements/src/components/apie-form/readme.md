# apie-form



<!-- Auto Generated Below -->


## Properties

| Property                    | Attribute                 | Description | Type                                                                         | Default                    |
| --------------------------- | ------------------------- | ----------- | ---------------------------------------------------------------------------- | -------------------------- |
| `action`                    | `action`                  |             | `string`                                                                     | `window.location.href`     |
| `csrfToken`                 | `csrf-token`              |             | `string`                                                                     | `null`                     |
| `debugMode`                 | `debug-mode`              |             | `boolean`                                                                    | `false`                    |
| `definitionId`              | `definition-id`           |             | `string`                                                                     | `undefined`                |
| `formDefinition`            | --                        |             | `FormDefinition`                                                             | `undefined`                |
| `initialValue` _(required)_ | --                        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean \| File>; }` | `undefined`                |
| `internalState`             | --                        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean>; }`         | `{}`                       |
| `method`                    | `method`                  |             | `string`                                                                     | `'post'`                   |
| `polymorphicColumnName`     | `polymorphic-column-name` |             | `string`                                                                     | `undefined`                |
| `polymorphicFormDefinition` | --                        |             | `string`                                                                     | `undefined`                |
| `renderInfo`                | --                        |             | `RenderInfo`                                                                 | `new FallbackRenderInfo()` |
| `submitLabel`               | `submit-label`            |             | `string`                                                                     | `'Submit'`                 |
| `supportsMultipart`         | `supports-multipart`      |             | `boolean`                                                                    | `false`                    |
| `validationErrors`          | --                        |             | `string`                                                                     | `{}`                       |
| `value`                     | --                        |             | `{ [key: string]: NestedRecordField<string \| number \| boolean \| File>; }` | `{}`                       |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Depends on

- [apie-single-input](../apie-single-input)
- [apie-form-map](../apie-form-map)
- [apie-form-select](../apie-form-select)
- [apie-render-types](../apie-render-types)
- [apie-markdown-render](../apie-markdown-render)
- [apie-combobox-input](../apie-combobox-input)
- [apie-php-date-input](../apie-php-date-input)
- [apie-file-preview](../apie-file-preview)

### Graph
```mermaid
graph TD;
  apie-form --> apie-single-input
  apie-form --> apie-form-map
  apie-form --> apie-form-select
  apie-form --> apie-render-types
  apie-form --> apie-markdown-render
  apie-form --> apie-combobox-input
  apie-form --> apie-php-date-input
  apie-form --> apie-file-preview
  apie-single-input --> apie-combobox-input
  apie-single-input --> apie-php-date-input
  apie-single-input --> apie-file-preview
  apie-single-input --> apie-markdown-render
  apie-combobox-input --> apie-combobox-input
  apie-combobox-input --> apie-php-date-input
  apie-combobox-input --> apie-file-preview
  apie-combobox-input --> apie-markdown-render
  apie-php-date-input --> apie-combobox-input
  apie-php-date-input --> apie-php-date-input
  apie-php-date-input --> apie-file-preview
  apie-php-date-input --> apie-markdown-render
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
  apie-form-map --> apie-combobox-input
  apie-form-map --> apie-php-date-input
  apie-form-map --> apie-file-preview
  apie-form-map --> apie-markdown-render
  apie-form-select --> apie-combobox-input
  apie-form-select --> apie-php-date-input
  apie-form-select --> apie-file-preview
  apie-form-select --> apie-markdown-render
  style apie-form fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
