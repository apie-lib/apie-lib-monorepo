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
        icon: 'calculator_outline'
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
        var _a;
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
            const type = blob.type || ((_a = response.headers.get('Content-Type')) === null || _a === void 0 ? void 0 : _a.split(';')[0]) || '';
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
        console.log(newFile === null || newFile === void 0 ? void 0 : newFile.type);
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
        return (h(Host, { key: '4bdac305c828006d1da4a48dda8f7e1d5d6503f0' }, h("div", { key: '68b90d88702e1adbfb090f70a1c7f9fcd35a7ae5', class: { block: true, dragging: this.dragging }, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, this.dragging && h("div", { key: '2bc180ded3c6f0e34f44cb541524e0ef242ab62c', class: "drop-overlay" }, this.dropText), h("div", { key: '230eec3e42942854ad6a2a15211b43222bfecd8c', class: "content" }, this.file && h("div", { key: '9ab8df1f353b0d97b69ce92235a51a9c2b80a1f0', class: "file" }, h("span", { key: 'c053f405b1f04b4d978ba83c798992b0179a1e8a', class: "icon" }, h("slot", { key: 'a89cdaeabb0010b0f3e24e29a57ccc2c870903a5', name: "icon" }, h("ion-icon", { key: 'a78a1968eb4bfa67bddab406606c7b7cf88a4fb0', name: this.icon }))), h("span", { key: '4665745ad7ca418d864e37e407d8d8d0115a5546', class: "file-name" }, this.file.name)), !this.file && h("div", { key: '26db463789b61e8b5913d9622f1b4d258529d7da', class: { empty: true, error: this.loadFailed } }, this.loading ? this.loadingText : this.loadFailed ? this.loadErrorText : this.noFileText), h("div", { key: 'd512325b2a5e3bd0afdaf8e4ac8e7d2bea63316f', class: "actions" }, this.uploadable && h("span", { key: '20ad1d41c681960231256a79eae77c23b3317bf5' }, h("input", { key: '3a3eff2a90cb06463f13cfc75572c2a51b1eebe7', type: "file", hidden: true, ref: (el) => (this.fileInput = el), onChange: (e) => {
                var _a;
                const input = e.target;
                this.selectFile((_a = input.files) === null || _a === void 0 ? void 0 : _a[0]);
                input.value = '';
            } }), this.file
            ? h("button", { type: "button", class: "icon-button", title: this.replaceText, "aria-label": this.replaceText, onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, h("ion-icon", { name: "cloud-upload-outline" }))
            : h("button", { type: "button", class: "secondary", onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, h("ion-icon", { name: "cloud-upload-outline" }), " ", this.uploadText)), this.renderPreview && h("button", { key: '2ce3d7d55767ae70835fc7b69a0a47b6140b23a8', type: "button", onClick: () => this.openPreview = !this.openPreview }, this.openPreview ? this.hidePreviewText : this.previewText), this.uploadable && this.file && h("button", { key: '097792ee47e3a85f8f4950e905b32e3084a0aa60', type: "button", class: "icon-button", title: this.removeText, "aria-label": this.removeText, onClick: () => this.removeFile() }, h("ion-icon", { key: 'b5d74eec848536033ff1f368c48bf237dd590d02', name: "close-outline" })))), this.openPreview && h("div", { key: 'd8aa41d878e631ca37436bfd4f60324e37263059', class: "preview" }, this.renderPreview && this.renderPreview(this.file)))));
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
