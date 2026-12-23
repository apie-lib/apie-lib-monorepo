import { Host, h } from "@stencil/core";
import { listArchiveEntries } from "../../utils/preview-utils";
export class ApieArchivePreview {
    constructor() {
        this.file = null;
        this.errorText = 'Could not read this archive';
        this.entries = [];
        this.failed = false;
    }
    onFileChange(newFile) {
        this.entries = [];
        this.failed = false;
        if (newFile === null) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file !== newFile) {
                return;
            }
            try {
                this.entries = listArchiveEntries(new Uint8Array(reader.result));
            }
            catch (e) {
                this.failed = true;
            }
        };
        reader.readAsArrayBuffer(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: 'c76a7fe79cef816d6a08be5c7c6f6d817566ae7d' }, this.failed && h("p", { key: '85e6150a71973dab7b3659768038ebe9f98bb0d4', class: "error" }, this.errorText), this.entries.length > 0 && (h("ul", { key: '7f3491a2f75f4bdc6cf73005b0c59d0ba089fa11' }, this.entries.map((entry) => (h("li", null, h("ion-icon", { name: entry.isDirectory ? 'folder-outline' : 'document-outline' }), " ", entry.name)))))));
    }
    static get is() { return "apie-archive-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-archive-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-archive-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "File | null",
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
            "errorText": {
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
                "attribute": "error-text",
                "defaultValue": "'Could not read this archive'"
            }
        };
    }
    static get states() {
        return {
            "entries": {},
            "failed": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
