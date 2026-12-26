# apie-php-date-input



<!-- Auto Generated Below -->


## Properties

| Property             | Attribute     | Description | Type                                                                     | Default                                                                                     |
| -------------------- | ------------- | ----------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `compiledDateformat` | --            |             | `DateFormatString`                                                       | `undefined`                                                                                 |
| `dateFormat`         | `date-format` |             | `string`                                                                 | `'Y-m-d\\TH:i'`                                                                             |
| `disabled`           | `disabled`    |             | `boolean`                                                                | `false`                                                                                     |
| `internalDate`       | --            |             | `PhpDate`                                                                | `new PhpDate('', '', '', '', '', '', '', Intl.DateTimeFormat().resolvedOptions().timeZone)` |
| `name`               | `name`        |             | `string`                                                                 | `undefined`                                                                                 |
| `renderInfo`         | --            |             | `RenderInfo`                                                             | `new FallbackRenderInfo()`                                                                  |
| `renderInputFn`      | --            |             | `(input: InputState, field: "display" \| TimeField) => VNode \| VNode[]` | `renderInput`                                                                               |
| `value`              | `value`       |             | `string`                                                                 | `undefined`                                                                                 |


## Events

| Event     | Description | Type                  |
| --------- | ----------- | --------------------- |
| `change`  |             | `CustomEvent<string>` |
| `touched` |             | `CustomEvent<void>`   |


## Methods

### `updateToCurrentTime() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot           | Description |
| -------------- | ----------- |
| `"datefields"` |             |
| `"hourfields"` |             |
| `"input"`      |             |
| `"now"`        |             |
| `"timezone"`   |             |


## Dependencies

### Used by

 - [apie-chat-agent](../apie-chat-agent)
 - [apie-combobox-input](../apie-combobox-input)
 - [apie-form](../apie-form)
 - [apie-form-map](../apie-form-map)
 - [apie-form-select](../apie-form-select)
 - [apie-php-date-input](.)
 - [apie-single-input](../apie-single-input)
 - [apie-test-input](../apie-test-input)

### Depends on

- [apie-combobox-input](../apie-combobox-input)
- [apie-php-date-input](.)
- [apie-file-preview](../apie-file-preview)
- [apie-markdown-render](../apie-markdown-render)

### Graph
```mermaid
graph TD;
  apie-php-date-input --> apie-php-date-input
  apie-combobox-input --> apie-php-date-input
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
  apie-chat-agent --> apie-php-date-input
  apie-form --> apie-php-date-input
  apie-form-map --> apie-php-date-input
  apie-form-select --> apie-php-date-input
  apie-single-input --> apie-php-date-input
  apie-test-input --> apie-php-date-input
  style apie-php-date-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
