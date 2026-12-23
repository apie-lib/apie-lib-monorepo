import { Host, h } from "@stencil/core";
import { marked } from "marked";
import DOMPurify from "dompurify";
export class ApieMarkdownPreview {
    constructor() {
        this.file = null;
        this.html = '';
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.html = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file === newFile) {
                this.html = DOMPurify.sanitize(marked.parse(reader.result, { async: false }));
            }
        };
        reader.readAsText(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: '34c384daf9c228d6a44313be0f0ef09da2cff44d' }, h("div", { key: 'dd6ae4ef91a39f97e7e973e426235c8da5b2df48', class: "markdown", innerHTML: this.html })));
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
            "html": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
