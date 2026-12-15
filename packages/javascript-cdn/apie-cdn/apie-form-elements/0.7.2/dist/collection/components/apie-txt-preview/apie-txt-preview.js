import { Host, h } from "@stencil/core";
export class ApieTxtPreview {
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
            this.contents = fileReader.result;
        };
        fileReader.readAsText(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: '7ddc1ef497dac6db9baac06a9b739feae4d4b9e6' }, h("pre", { key: '8b656f65988e9c3cbedde6f27f1a17a5d2812d77' }, this.contents)));
    }
    static get is() { return "apie-txt-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-txt-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-txt-preview.css"]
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
