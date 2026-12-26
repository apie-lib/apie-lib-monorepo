# apie-single-input



<!-- Auto Generated Below -->


## Properties

| Property                | Attribute              | Description | Type                  | Default                                   |
| ----------------------- | ---------------------- | ----------- | --------------------- | ----------------------------------------- |
| `additionalSettings`    | --                     |             | `SingleFieldSettings` | `{}`                                      |
| `allowsNull`            | `allows-null`          |             | `boolean`             | `false`                                   |
| `emptyStringAllowed`    | `empty-string-allowed` |             | `boolean`             | `false`                                   |
| `internalState`         | `internal-state`       |             | `any`                 | `{}`                                      |
| `label`                 | `label`                |             | `string`              | `null`                                    |
| `name`                  | `name`                 |             | `string`              | `undefined`                               |
| `optional`              | `optional`             |             | `boolean`             | `false`                                   |
| `renderInfo`            | --                     |             | `RenderInfo`          | `new FallbackRenderInfo()`                |
| `required`              | `required`             |             | `boolean`             | `false`                                   |
| `serverValidationError` | --                     |             | `string`              | `{}`                                      |
| `types`                 | `types`                |             | `string`              | `''`                                      |
| `validationResult`      | --                     |             | `ValidationResult`    | `{     valid: true,     messages: []   }` |
| `value`                 | `value`                |             | `string`              | `undefined`                               |


## Events

| Event                  | Description | Type                       |
| ---------------------- | ----------- | -------------------------- |
| `internalStateChanged` |             | `CustomEvent<any>`         |
| `touched`              |             | `CustomEvent<ChangeEvent>` |
| `triggerChange`        |             | `CustomEvent<ChangeEvent>` |
| `valueRemoved`         |             | `CustomEvent<ChangeEvent>` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [apie-form](../apie-form)

### Depends on

- [apie-combobox-input](../apie-combobox-input)
- [apie-php-date-input](../apie-php-date-input)
- [apie-file-preview](../apie-file-preview)
- [apie-markdown-render](../apie-markdown-render)

### Graph
```mermaid
graph TD;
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
  apie-form --> apie-single-input
  style apie-single-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
