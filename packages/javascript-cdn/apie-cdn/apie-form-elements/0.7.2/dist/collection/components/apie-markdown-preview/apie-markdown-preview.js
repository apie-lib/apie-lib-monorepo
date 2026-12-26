import { Host, h } from "@stencil/core";
export class ApieMarkdownPreview {
    constructor() {
        this.file = null;
        this.markdown = '';
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.markdown = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file === newFile) {
                this.markdown = reader.result;
            }
        };
        reader.readAsText(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: '6dc2a9015a6ea70ecd3df5ee7f9d3bd2b32c48c5' }, h("apie-markdown-render", { key: '2751476a00281ade440c52ab81cee6ae53c686e2', markdown: this.markdown })));
    }
    static get is() { return "apie-markdown-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-markdown-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-markdown-preview.css"]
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
            "markdown": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
