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
        return (h(Host, { key: '7fd2c2d0f5ffb44ee08d9dc3d055b6782d27e539' }, this.base64Url && h("img", { key: '14ec582a36939aefeb79f34f00db1d6cc63076bb', src: this.base64Url, alt: "", role: "presentation" })));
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
