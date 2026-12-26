# apie-chat-agent



<!-- Auto Generated Below -->


## Overview

Chat widget that talks to a server side chat endpoint. The endpoint holds the AI api key, so it is never known in the browser.
Like apie-form the elements are rendered with a RenderInfo, so layouts can replace how the chat is rendered.

## Properties

| Property                | Attribute          | Description                                                                                                                             | Type         | Default                        |
| ----------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------------------ |
| `endpoint` _(required)_ | `endpoint`         | Url of the endpoint that handles the chat messages.                                                                                     | `string`     | `undefined`                    |
| `loadingLabel`          | `loading-label`    |                                                                                                                                         | `string`     | `'...'`                        |
| `open`                  | `open`             |                                                                                                                                         | `boolean`    | `false`                        |
| `pageTitle`             | `page-title`       | Page title sent as context to the agent. Defaults to document.title.                                                                    | `string`     | `undefined`                    |
| `pageUrl`               | `page-url`         | Page url sent as context to the agent. Defaults to the current path without the prefix of the endpoint (everything before _chat-agent). | `string`     | `undefined`                    |
| `placeholder`           | `placeholder`      |                                                                                                                                         | `string`     | `'Ask something...'`           |
| `renderInfo`            | --                 |                                                                                                                                         | `RenderInfo` | `new FallbackRenderInfo()`     |
| `submitLabel`           | `submit-label`     |                                                                                                                                         | `string`     | `'Send'`                       |
| `toggleLabel`           | `toggle-label`     |                                                                                                                                         | `string`     | `'Chat'`                       |
| `unavailableText`       | `unavailable-text` |                                                                                                                                         | `string`     | `'Chat agent is unavailable.'` |


## Events

| Event              | Description                                                                                      | Type                |
| ------------------ | ------------------------------------------------------------------------------------------------ | ------------------- |
| `chatAgentChanged` | Emitted when the agent changed data on the server, so the contents of the page can be refreshed. | `CustomEvent<void>` |


## Dependencies

### Depends on

- [apie-combobox-input](../apie-combobox-input)
- [apie-php-date-input](../apie-php-date-input)
- [apie-file-preview](../apie-file-preview)
- [apie-markdown-render](../apie-markdown-render)

### Graph
```mermaid
graph TD;
  apie-chat-agent --> apie-combobox-input
  apie-chat-agent --> apie-php-date-input
  apie-chat-agent --> apie-file-preview
  apie-chat-agent --> apie-markdown-render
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
  style apie-chat-agent fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
