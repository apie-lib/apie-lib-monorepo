import { Host, h } from "@stencil/core";
import hljs from "highlight.js/lib/common";
import { getCodeLanguage, splitHighlightedLines } from "../../utils/preview-utils";
export class ApieCodePreview {
    constructor() {
        this.file = null;
        this.lines = [];
    }
    onFileChange(newFile) {
        if (newFile === null) {
            this.lines = [];
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file !== newFile) {
                return;
            }
            const language = getCodeLanguage(newFile);
            const code = reader.result;
            const html = language
                ? hljs.highlight(code, { language, ignoreIllegals: true }).value
                : hljs.highlightAuto(code).value;
            this.lines = splitHighlightedLines(html);
        };
        reader.readAsText(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        return (h(Host, { key: '3967aff54bae08d9366249efa53d14754eea7ca0' }, h("pre", { key: 'ebca8e479dd3c61c68245a2ca9a5d72b5a17cc72', class: "hljs" }, h("table", { key: 'a2d9c5b75b3718a2b4842bca4df9dacf56d12699' }, h("tbody", { key: '8e87fa172095cc58d271a7584316323d9f1a19fa' }, this.lines.map((line, index) => (h("tr", null, h("td", { class: "line-number" }, index + 1), h("td", { class: "line", innerHTML: line || ' ' })))))))));
    }
    static get is() { return "apie-code-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-code-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-code-preview.css"]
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
            "lines": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
