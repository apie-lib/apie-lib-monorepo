# apie-form-select



<!-- Auto Generated Below -->


## Properties

| Property                | Attribute | Description | Type            | Default                    |
| ----------------------- | --------- | ----------- | --------------- | -------------------------- |
| `internalState`         | --        |             | `any \| string` | `{}`                       |
| `label`                 | `label`   |             | `string`        | `null`                     |
| `name`                  | `name`    |             | `string`        | `undefined`                |
| `options`               | --        |             | `Option[]`      | `[]`                       |
| `renderInfo`            | --        |             | `RenderInfo`    | `new FallbackRenderInfo()` |
| `serverValidationError` | --        |             | `string`        | `{}`                       |
| `subElements`           | --        |             | `VNode[]`       | `undefined`                |
| `value`                 | --        |             | `any \| string` | `undefined`                |


## Events

| Event                  | Description | Type                       |
| ---------------------- | ----------- | -------------------------- |
| `triggerChange`        |             | `CustomEvent<ChangeEvent>` |
| `triggerInternalState` |             | `CustomEvent<ChangeEvent>` |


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
  apie-form-select --> apie-combobox-input
  apie-form-select --> apie-php-date-input
  apie-form-select --> apie-file-preview
  apie-form-select --> apie-markdown-render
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
  apie-form --> apie-form-select
  style apie-form-select fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
