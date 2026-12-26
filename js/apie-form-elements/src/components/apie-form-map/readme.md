# apie-form-map



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute | Description | Type            | Default                    |
| ------------- | --------- | ----------- | --------------- | -------------------------- |
| `label`       | `label`   |             | `string`        | `null`                     |
| `name`        | `name`    |             | `string`        | `undefined`                |
| `renderInfo`  | --        |             | `RenderInfo`    | `new FallbackRenderInfo()` |
| `subElements` | --        |             | `VNode[]`       | `undefined`                |
| `types`       | `types`   |             | `string`        | `''`                       |
| `value`       | --        |             | `any \| string` | `undefined`                |


## Events

| Event           | Description | Type                       |
| --------------- | ----------- | -------------------------- |
| `triggerChange` |             | `CustomEvent<ChangeEvent>` |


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
  apie-form-map --> apie-combobox-input
  apie-form-map --> apie-php-date-input
  apie-form-map --> apie-file-preview
  apie-form-map --> apie-markdown-render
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
  apie-form --> apie-form-map
  style apie-form-map fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
