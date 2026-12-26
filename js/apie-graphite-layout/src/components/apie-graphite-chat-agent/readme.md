# apie-graphite-chat-agent



<!-- Auto Generated Below -->


## Overview

Renders the apie-chat-agent of apie-form-elements with the look of this layout.

## Properties

| Property                | Attribute  | Description | Type     | Default     |
| ----------------------- | ---------- | ----------- | -------- | ----------- |
| `endpoint` _(required)_ | `endpoint` |             | `string` | `undefined` |


## Dependencies

### Depends on

- apie-chat-agent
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
  apie-graphite-chat-agent --> apie-chat-agent
  apie-graphite-chat-agent --> gr-checkbox
  apie-graphite-chat-agent --> apie-graphite-validation-error
  apie-graphite-chat-agent --> gr-input
  apie-graphite-chat-agent --> gr-textarea
  apie-graphite-chat-agent --> apie-file-preview
  apie-graphite-chat-agent --> gr-select
  apie-graphite-chat-agent --> gr-menu-item
  apie-graphite-chat-agent --> gr-button
  apie-graphite-chat-agent --> gr-field-group
  apie-graphite-chat-agent --> apie-markdown-render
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
  style apie-graphite-chat-agent fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
