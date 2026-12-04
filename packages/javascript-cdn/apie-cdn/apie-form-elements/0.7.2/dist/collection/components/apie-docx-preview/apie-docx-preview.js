import { Host, h } from "@stencil/core";
import * as docx from "docx-preview";
export class ApieDocxPreview {
    constructor() {
        this.file = null;
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.container.innerHTML = '';
            return;
        }
        docx.renderAsync(newFile, this.container);
    }
    componentWillLoad() {
        Promise.resolve().then(() => {
            if (this.container) {
                this.onFileChange(this.file);
            }
        });
    }
    render() {
        return (h(Host, { key: 'aa76cc2395c2da1bd0904f21a8c986e2e34f424e' }, h("div", { key: 'f20a9eadd889f9f9dcbddfa95bd4422f5093f1e1', ref: el => this.container = el })));
    }
    static get is() { return "apie-docx-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-docx-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-docx-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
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
            }
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
