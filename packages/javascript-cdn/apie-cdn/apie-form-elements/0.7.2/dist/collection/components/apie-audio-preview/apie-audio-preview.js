import { Host, h } from "@stencil/core";
export class ApieAudioPreview {
    constructor() {
        this.file = null;
        this.objectUrl = null;
    }
    onFileChange(newFile) {
        this.revokeUrl();
        if (newFile) {
            this.objectUrl = URL.createObjectURL(newFile);
        }
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    disconnectedCallback() {
        this.revokeUrl();
    }
    revokeUrl() {
        if (this.objectUrl) {
            URL.revokeObjectURL(this.objectUrl);
            this.objectUrl = null;
        }
    }
    render() {
        return (h(Host, { key: '8f95db2330d8d4b13b65c80bccc6c0a661315871' }, this.objectUrl && h("audio", { key: 'ebe971e460f772cf9da11a52bfd71db0b98bd487', controls: true, controlsList: "nodownload", src: this.objectUrl })));
    }
    static get is() { return "apie-audio-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-audio-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-audio-preview.css"]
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
            "objectUrl": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
