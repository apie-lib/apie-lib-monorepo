# apie-file-preview



<!-- Auto Generated Below -->


## Properties

| Property          | Attribute           | Description                                                                         | Type      | Default                  |
| ----------------- | ------------------- | ----------------------------------------------------------------------------------- | --------- | ------------------------ |
| `dropText`        | `drop-text`         |                                                                                     | `string`  | `'Drop file to replace'` |
| `file`            | --                  |                                                                                     | `File`    | `null`                   |
| `hidePreviewText` | `hide-preview-text` |                                                                                     | `string`  | `'Hide preview'`         |
| `link`            | `link`              | Optional URL of a file to download and preview. Ignored while a file is set.        | `string`  | `null`                   |
| `loadErrorText`   | `load-error-text`   |                                                                                     | `string`  | `'Could not load file'`  |
| `loadingText`     | `loading-text`      |                                                                                     | `string`  | `'Loading file...'`      |
| `noFileText`      | `no-file-text`      |                                                                                     | `string`  | `'No file selected'`     |
| `previewText`     | `preview-text`      |                                                                                     | `string`  | `'Preview file'`         |
| `removeText`      | `remove-text`       |                                                                                     | `string`  | `'Remove file'`          |
| `replaceText`     | `replace-text`      |                                                                                     | `string`  | `'Replace file'`         |
| `uploadText`      | `upload-text`       |                                                                                     | `string`  | `'Upload file'`          |
| `uploadable`      | `uploadable`        | Shows an upload button and allows dropping a file on the block to replace the file. | `boolean` | `false`                  |


## Events

| Event        | Description                                                        | Type                |
| ------------ | ------------------------------------------------------------------ | ------------------- |
| `fileChange` | Emitted when the user picks or drops a file, or removes it (null). | `CustomEvent<File>` |


## Slots

| Slot     | Description |
| -------- | ----------- |
| `"icon"` |             |


## Dependencies

### Used by

 - [apie-chat-agent](../apie-chat-agent)
 - [apie-combobox-input](../apie-combobox-input)
 - [apie-form](../apie-form)
 - [apie-form-map](../apie-form-map)
 - [apie-form-select](../apie-form-select)
 - [apie-php-date-input](../apie-php-date-input)
 - [apie-single-input](../apie-single-input)
 - [apie-test-input](../apie-test-input)

### Depends on

- [apie-image-preview](../apie-image-preview)
- [apie-html-preview](../apie-html-preview)
- [apie-pdf-preview](../apie-pdf-preview)
- [apie-txt-preview](../apie-txt-preview)
- [apie-json-preview](../apie-json-preview)
- [apie-docx-preview](../apie-docx-preview)
- [apie-midi-preview](../apie-midi-preview)
- [apie-audio-preview](../apie-audio-preview)
- [apie-font-preview](../apie-font-preview)
- [apie-3ds-preview](../apie-3ds-preview)
- [apie-archive-preview](../apie-archive-preview)
- [apie-markdown-preview](../apie-markdown-preview)
- [apie-code-preview](../apie-code-preview)
- [apie-xlsx-preview](../apie-xlsx-preview)

### Graph
```mermaid
graph TD;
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
  apie-chat-agent --> apie-file-preview
  apie-combobox-input --> apie-file-preview
  apie-form --> apie-file-preview
  apie-form-map --> apie-file-preview
  apie-form-select --> apie-file-preview
  apie-php-date-input --> apie-file-preview
  apie-single-input --> apie-file-preview
  apie-test-input --> apie-file-preview
  style apie-file-preview fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
