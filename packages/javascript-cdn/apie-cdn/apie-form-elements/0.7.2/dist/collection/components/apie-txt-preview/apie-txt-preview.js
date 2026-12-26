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
        return (h(Host, { key: 'f7d5d07434bcadc1fb8e0a1076731a1aedf862f2' }, h("pre", { key: '47de11a31babed3b25367dd656d92879f1b1e5db' }, this.contents)));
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
