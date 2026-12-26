# apie-combobox-input



<!-- Auto Generated Below -->


## Properties

| Property          | Attribute          | Description | Type                                                                                               | Default                    |
| ----------------- | ------------------ | ----------- | -------------------------------------------------------------------------------------------------- | -------------------------- |
| `autocompleteUrl` | `autocomplete-url` |             | `string`                                                                                           | `undefined`                |
| `disabled`        | `disabled`         |             | `boolean`                                                                                          | `false`                    |
| `label`           | `label`            |             | `string`                                                                                           | `null`                     |
| `name`            | `name`             |             | `string`                                                                                           | `undefined`                |
| `optionRender`    | --                 |             | `(options: ComboboxResult[], optionClicked: (result: ComboboxResult) => void) => VNode \| VNode[]` | `defaultOptionsRender`     |
| `options`         | --                 |             | `ComboboxResult[]`                                                                                 | `[]`                       |
| `removeDisabled`  | `remove-disabled`  |             | `boolean`                                                                                          | `false`                    |
| `renderInfo`      | --                 |             | `RenderInfo`                                                                                       | `new FallbackRenderInfo()` |
| `selectedValues`  | --                 |             | `string[]`                                                                                         | `[]`                       |
| `touched`         | `touched`          |             | `boolean`                                                                                          | `undefined`                |
| `value`           | `value`            |             | `string`                                                                                           | `undefined`                |


## Events

| Event                  | Description | Type                          |
| ---------------------- | ----------- | ----------------------------- |
| `fieldTouched`         |             | `CustomEvent<boolean>`        |
| `optionClicked`        |             | `CustomEvent<ComboboxResult>` |
| `selectedValueChanged` |             | `CustomEvent<string[]>`       |
| `valueChanged`         |             | `CustomEvent<string>`         |


## Methods

### `refetch() => Promise<Array<ComboboxResult>>`



#### Returns

Type: `Promise<ComboboxResult[]>`




## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [apie-chat-agent](../apie-chat-agent)
 - [apie-combobox-input](.)
 - [apie-form](../apie-form)
 - [apie-form-map](../apie-form-map)
 - [apie-form-select](../apie-form-select)
 - [apie-php-date-input](../apie-php-date-input)
 - [apie-single-input](../apie-single-input)
 - [apie-test-input](../apie-test-input)

### Depends on

- [apie-combobox-input](.)
- [apie-php-date-input](../apie-php-date-input)
- [apie-file-preview](../apie-file-preview)
- [apie-markdown-render](../apie-markdown-render)

### Graph
```mermaid
graph TD;
  apie-combobox-input --> apie-combobox-input
  apie-php-date-input --> apie-combobox-input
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
  apie-chat-agent --> apie-combobox-input
  apie-form --> apie-combobox-input
  apie-form-map --> apie-combobox-input
  apie-form-select --> apie-combobox-input
  apie-single-input --> apie-combobox-input
  apie-test-input --> apie-combobox-input
  style apie-combobox-input fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
