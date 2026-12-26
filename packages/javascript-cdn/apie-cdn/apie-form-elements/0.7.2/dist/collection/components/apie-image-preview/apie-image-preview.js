import { Host, h } from "@stencil/core";
export class ApieImagePreview {
    constructor() {
        this.file = null;
        this.base64Url = null;
    }
    onFileChange(newFile) {
        if (!newFile) {
            this.base64Url = null;
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file === newFile) {
                this.base64Url = reader.result;
            }
        };
        reader.readAsDataURL(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: 'bb494a3bac066e246462b90accf468b3d78c119e' }, this.base64Url && h("img", { key: '87d64d0e892c5caea962fcc1e25cc2e0ffa43431', src: this.base64Url, alt: "", role: "presentation" })));
    }
    static get is() { return "apie-image-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-image-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-image-preview.css"]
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
    static get states() {
        return {
            "base64Url": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
