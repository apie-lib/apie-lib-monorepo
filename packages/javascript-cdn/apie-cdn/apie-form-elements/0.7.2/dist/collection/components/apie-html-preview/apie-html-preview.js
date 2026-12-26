import { Host, h } from "@stencil/core";
export class ApieHtmlPreview {
    constructor() {
        this.file = null;
        this.contents = null;
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.contents = null;
            return;
        }
        const fileReader = new FileReader();
        fileReader.onload = () => {
            console.log(fileReader.result);
            this.contents = fileReader.result;
        };
        fileReader.readAsDataURL(newFile);
    }
    componentWillLoad() {
        Promise.resolve().then(() => {
            this.onFileChange(this.file);
        });
    }
    render() {
        return (h(Host, { key: '7f97e1543c4307dbf0be4a9181664961bfeb2afe' }, this.contents && h("iframe", { key: '3f352353b9ce3aa6deb3d6ea668668071ca39efa', src: this.contents, sandbox: "allow-scripts" })));
    }
    static get is() { return "apie-html-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-html-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-html-preview.css"]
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
            }
        };
    }
    static get states() {
        return {
            "contents": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
