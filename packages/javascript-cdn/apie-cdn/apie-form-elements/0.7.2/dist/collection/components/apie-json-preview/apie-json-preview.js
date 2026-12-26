import { Host, h } from "@stencil/core";
let loaded = false;
export class ApieJsonPreview {
    constructor() {
        this.file = null;
        this.contents = null;
        this.data = null;
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.contents = null;
            return;
        }
        const fileReader = new FileReader();
        fileReader.onload = () => {
            this.contents = fileReader.result;
            this.data = JSON.parse(this.contents);
        };
        fileReader.readAsText(newFile);
    }
    componentWillLoad() {
        if (!loaded) {
            loaded = true;
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/@alenaksu/json-viewer@2.0.0/dist/json-viewer.bundle.js';
            document.head.append(script);
        }
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: '769f30e78b2fd2c199f2504dc232afb1d0ce6766' }, h("json-viewer", { key: '8d748e316aec0435066149d71c2bb35d0186a558', data: this.data })));
    }
    static get is() { return "apie-json-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-json-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-json-preview.css"]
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
            "contents": {},
            "data": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
