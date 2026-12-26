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
        return (h(Host, { key: '63487409706ff57b2403ad44d96b896dc77a0870' }, h("div", { key: '4025198bc1d1c09520957b894e1fe73ef581c578', ref: el => this.container = el })));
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
