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
        return (h(Host, { key: '9505a7499dad9decb1d8f0965fcba0d1a989d5b0' }, h("div", { key: '5ebb7538ab1d06453541a13a022cf7a824dc2ffc', ref: el => this.container = el })));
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
