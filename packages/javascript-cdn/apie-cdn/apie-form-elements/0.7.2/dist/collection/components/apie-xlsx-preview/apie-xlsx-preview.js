import { Host, h } from "@stencil/core";
import xlsxViewer from "xlsx-viewer";
export class ApieXlsxPreview {
    constructor() {
        this.file = null;
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.container.innerHTML = '';
            return;
        }
        xlsxViewer.renderXlsx(newFile, this.container);
    }
    componentWillLoad() {
        Promise.resolve().then(() => {
            if (this.container) {
                this.onFileChange(this.file);
            }
        });
    }
    render() {
        return (h(Host, { key: 'b5a816a455f7767517dddc98902b77c3a8720099' }, h("div", { key: '66134a76c876de0a15e7a2e8d2c8db233502a0b7', ref: el => this.container = el })));
    }
    static get is() { return "apie-xlsx-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["../../../node_modules/xlsx-viewer/lib/index.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["../../../node_modules/xlsx-viewer/lib/index.css"]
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
