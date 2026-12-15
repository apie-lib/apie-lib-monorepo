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
        return (h(Host, { key: '8a4ca02a8d741ae34025d8358eb26741b6ac7b11' }, this.contents && h("iframe", { key: '30ea181920cdeecfe897d2f7003414d182d7481a', src: this.contents, sandbox: "allow-scripts" })));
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
