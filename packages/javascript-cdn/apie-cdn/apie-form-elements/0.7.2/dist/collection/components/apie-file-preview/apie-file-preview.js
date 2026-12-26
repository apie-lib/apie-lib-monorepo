import { Host, h } from "@stencil/core";
import { getCodeLanguage, isArchiveFile } from "../../utils/preview-utils";
const fileRenderers = [
    // HTML files
    {
        isSupported(f) {
            return f.type === 'text/html';
        },
        render(f) {
            return h("apie-html-preview", { file: f });
        },
        icon: 'logo-html5'
    },
    // PDF files
    {
        isSupported(f) {
            return f.type === 'application/pdf';
        },
        render(f) {
            return h("apie-pdf-preview", { file: f });
        },
        icon: 'document-text-outline'
    },
    // TXT files
    {
        isSupported(f) {
            return f.type === 'text/plain';
        },
        render(f) {
            return h("apie-txt-preview", { file: f });
        },
        icon: 'document-text-outline'
    },
    // JSON files
    {
        isSupported(f) {
            return f.type === 'application/json';
        },
        render(f) {
            return h("apie-json-preview", { file: f });
        },
        icon: 'logo-nodejs'
    },
    // DOCX files
    {
        isSupported(f) {
            return f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        },
        render(f) {
            return h("apie-docx-preview", { file: f });
        },
        icon: 'document-outline'
    },
    // Images, including svg which the source code renderer would otherwise pick up as xml
    {
        isSupported(f) {
            return f.type.startsWith('image/');
        },
        render(f) {
            return h("apie-image-preview", { file: f });
        },
        icon: 'image-outline'
    },
    // MIDI files; browsers can't play these with <audio>, so this must come before the audio renderer
    {
        isSupported(f) {
            return /^audio\/(x-)?midi?$/.test(f.type) || /\.midi?$/i.test(f.name);
        },
        render(f) {
            return h("apie-midi-preview", { file: f });
        },
        icon: 'musical-notes-outline'
    },
    // Audio files
    {
        isSupported(f) {
            return f.type.startsWith('audio/');
        },
        render(f) {
            return h("apie-audio-preview", { file: f });
        },
        icon: 'musical-notes-outline'
    },
    // Font files (ttf, otf, woff, woff2)
    {
        isSupported(f) {
            return /^(font\/|application\/(x-)?font-)/.test(f.type) || /\.(ttf|otf|woff2?)$/i.test(f.name);
        },
        render(f) {
            return h("apie-font-preview", { file: f });
        },
        icon: 'text-outline'
    },
    // 3D Studio models
    {
        isSupported(f) {
            return /\.3ds$/i.test(f.name);
        },
        render(f) {
            return h("apie-3ds-preview", { file: f });
        },
        icon: 'cube-outline'
    },
    // Archives: zip, tar and tar.gz
    {
        isSupported(f) {
            return isArchiveFile(f);
        },
        render(f) {
            return h("apie-archive-preview", { file: f });
        },
        icon: 'archive-outline'
    },
    // Markdown files; must come before the source code renderer
    {
        isSupported(f) {
            return f.type === 'text/markdown' || /\.(md|markdown)$/i.test(f.name);
        },
        render(f) {
            return h("apie-markdown-preview", { file: f });
        },
        icon: 'logo-markdown'
    },
    // Source code files, detected by extension
    {
        isSupported(f) {
            return getCodeLanguage(f) !== null;
        },
        render(f) {
            return h("apie-code-preview", { file: f });
        },
        icon: 'code-slash-outline'
    },
    // XLSX files
    {
        isSupported(f) {
            return f.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        },
        render(f) {
            return h("apie-xlsx-preview", { file: f });
        },
        icon: 'calculator-outline'
    },
    // Any other text/* file (csv, markdown, css, ...); must stay last as a fallback
    {
        isSupported(f) {
            return f.type.startsWith('text/');
        },
        render(f) {
            return h("apie-txt-preview", { file: f });
        },
        icon: 'document-text-outline'
    }
];
export class ApieFilePreview {
    constructor() {
        this.file = null;
        /** Shows an upload button and allows dropping a file on the block to replace the file. */
        this.uploadable = false;
        this.uploadText = 'Upload file';
        this.dropText = 'Drop file to replace';
        this.replaceText = 'Replace file';
        this.removeText = 'Remove file';
        this.dragging = false;
        /** Optional URL of a file to download and preview. Ignored while a file is set. */
        this.link = null;
        this.loadingText = 'Loading file...';
        this.loadErrorText = 'Could not load file';
        this.loading = false;
        this.loadFailed = false;
        this.noFileText = 'No file selected';
        this.previewText = 'Preview file';
        this.hidePreviewText = 'Hide preview';
        this.openPreview = false;
        this.base64Url = null;
        this.renderPreview = null;
        this.icon = 'document-outline';
        this.loadRequest = 0;
        this.onDragOver = (e) => {
            var _a;
            if (this.uploadable && ((_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.types.includes('Files'))) {
                e.preventDefault();
                this.dragging = true;
            }
        };
        this.onDragLeave = (e) => {
            // dragleave also fires when entering child elements
            if (!e.currentTarget.contains(e.relatedTarget)) {
                this.dragging = false;
            }
        };
        this.onDrop = (e) => {
            var _a;
            if (!this.uploadable) {
                return;
            }
            e.preventDefault();
            this.dragging = false;
            this.selectFile((_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.files[0]);
        };
    }
    componentWillLoad() {
        if (this.file) {
            this.onFileChange(this.file);
        }
        else {
            return this.loadLink();
        }
    }
    onLinkChange() {
        if (!this.file) {
            return this.loadLink();
        }
    }
    async loadLink() {
        const request = ++this.loadRequest;
        this.loadFailed = false;
        if (!this.link) {
            this.loading = false;
            return;
        }
        this.loading = true;
        try {
            const response = await fetch(this.link);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const blob = await response.blob();
            if (request !== this.loadRequest || this.file) {
                return;
            }
            const disposition = response.headers.get('Content-Disposition') || '';
            const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
            const path = new URL(this.link, document.baseURI).pathname;
            const name = match ? decodeURIComponent(match[1]) : (decodeURIComponent(path.split('/').pop() || '') || 'download');
            const type = (blob.type || response.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
            this.file = new File([blob], name, { type });
            this.onFileChange(this.file);
        }
        catch (e) {
            if (request === this.loadRequest) {
                this.loadFailed = true;
            }
        }
        finally {
            if (request === this.loadRequest) {
                this.loading = false;
            }
        }
    }
    onFileChange(newFile) {
        var _a, _b, _c;
        this.icon = 'document-outline';
        this.renderPreview = null;
        if (newFile === null) {
            return;
        }
        fileRenderers.some((fileRender) => {
            const supported = fileRender.isSupported(newFile);
            if (supported) {
                this.renderPreview = fileRender.render;
                this.icon = fileRender.icon;
            }
            return supported;
        });
        if ((_a = this.file) === null || _a === void 0 ? void 0 : _a.type) {
            Promise.resolve((_b = window.ImageDecoder) === null || _b === void 0 ? void 0 : _b.isTypeSupported((_c = this.file) === null || _c === void 0 ? void 0 : _c.type)).then((imageSupport) => {
                if (imageSupport) {
                    this.renderPreview = this.renderWebImage;
                    this.icon = 'image-outline';
                }
            });
        }
    }
    renderWebImage() {
        return (h("apie-image-preview", { file: this.file }));
    }
    selectFile(file) {
        if (file) {
            this.file = file;
            this.fileChange.emit(file);
        }
    }
    removeFile() {
        this.loadRequest++;
        this.file = null;
        this.openPreview = false;
        this.fileChange.emit(null);
    }
    render() {
        return (h(Host, { key: 'b3fa4f25508a19ecb2093d2ddc3de3a4afe5390a' }, h("div", { key: '1b43d41d0728ce936295b873ee259391035fd982', class: { block: true, dragging: this.dragging }, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, this.dragging && h("div", { key: '473bef8f56e41550160d79d189839c2dc5451fca', class: "drop-overlay" }, this.dropText), h("div", { key: '2b69b1fe09054560183923d8e1f788f2ebd5f9d5', class: "content" }, this.file && h("div", { key: '474790e97273cc05494798c7c84366ee26ead313', class: "file" }, h("span", { key: '6e65fdf3f138ff92e3c80a47aa5efd7b566afe01', class: "icon" }, h("slot", { key: '9c6d08ac567a602e4642c7d8e85391f19f53a14b', name: "icon" }, h("ion-icon", { key: '05d8b21d74bb016b683d8971a4d6bc940420f26b', name: this.icon }))), h("span", { key: '0112a7168d78cdc693712c0b3aa737001322d5ed', class: "file-name" }, this.file.name)), !this.file && h("div", { key: '6cd3a5be984613864cf0872997080c7005da9767', class: { empty: true, error: this.loadFailed } }, this.loading ? this.loadingText : this.loadFailed ? this.loadErrorText : this.noFileText), h("div", { key: '29aaa9efbf1d5956b94c5f432dd1d201d3f817d3', class: "actions" }, this.uploadable && h("span", { key: '62cc3a6e3576ca755548f888959e4ff2f9fd5aca' }, h("input", { key: '2ab6ee6b128f8b9b40e97264993e06f8c3b27e2c', type: "file", hidden: true, ref: (el) => (this.fileInput = el), onChange: (e) => {
                var _a;
                const input = e.target;
                this.selectFile((_a = input.files) === null || _a === void 0 ? void 0 : _a[0]);
                input.value = '';
            } }), this.file
            ? h("button", { type: "button", class: "icon-button", title: this.replaceText, "aria-label": this.replaceText, onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, h("ion-icon", { name: "cloud-upload-outline" }))
            : h("button", { type: "button", class: "secondary", onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, h("ion-icon", { name: "cloud-upload-outline" }), " ", this.uploadText)), this.renderPreview && h("button", { key: 'f2962dc6276fc2f39201bf155fc68982e75444b7', type: "button", onClick: () => this.openPreview = !this.openPreview }, this.openPreview ? this.hidePreviewText : this.previewText), this.uploadable && this.file && h("button", { key: 'dbefe6f90dbdf2e637d76b5e46405a7325923237', type: "button", class: "icon-button", title: this.removeText, "aria-label": this.removeText, onClick: () => this.removeFile() }, h("ion-icon", { key: 'd60b99fef7c87a73210dfdbdce64ba01231a1346', name: "close-outline" })))), this.openPreview && h("div", { key: '5fb04af510c85e8f09417affe37d9be8aad151c4', class: "preview" }, this.renderPreview && this.renderPreview(this.file)))));
    }
    static get is() { return "apie-file-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-file-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-file-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "File|null",
                    "resolved": "File",
                    "references": {
                        "File": {
                            "location": "global",
                            "id": "global::File"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "uploadable": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Shows an upload button and allows dropping a file on the block to replace the file."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "uploadable",
                "defaultValue": "false"
            },
            "uploadText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "upload-text",
                "defaultValue": "'Upload file'"
            },
            "dropText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "drop-text",
                "defaultValue": "'Drop file to replace'"
            },
            "replaceText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "replace-text",
                "defaultValue": "'Replace file'"
            },
            "removeText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "remove-text",
                "defaultValue": "'Remove file'"
            },
            "link": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string | null",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Optional URL of a file to download and preview. Ignored while a file is set."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "link",
                "defaultValue": "null"
            },
            "loadingText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "loading-text",
                "defaultValue": "'Loading file...'"
            },
            "loadErrorText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "load-error-text",
                "defaultValue": "'Could not load file'"
            },
            "noFileText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "no-file-text",
                "defaultValue": "'No file selected'"
            },
            "previewText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "preview-text",
                "defaultValue": "'Preview file'"
            },
            "hidePreviewText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hide-preview-text",
                "defaultValue": "'Hide preview'"
            }
        };
    }
    static get states() {
        return {
            "dragging": {},
            "loading": {},
            "loadFailed": {},
            "openPreview": {},
            "base64Url": {},
            "renderPreview": {},
            "icon": {}
        };
    }
    static get events() {
        return [{
                "method": "fileChange",
                "name": "fileChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user picks or drops a file, or removes it (null)."
                },
                "complexType": {
                    "original": "File | null",
                    "resolved": "File",
                    "references": {
                        "File": {
                            "location": "global",
                            "id": "global::File"
                        }
                    }
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "link",
                "methodName": "onLinkChange"
            }, {
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
