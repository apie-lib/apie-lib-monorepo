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
        return (h(Host, { key: '3ae35db9c4dcd4ac7f9e96a8eea195864c0425eb' }, h("pre", { key: 'b897ba6e83ec753c0e38921d66744ac8a7cadd71', class: "hljs" }, h("table", { key: 'cf95be3fa83807934dc5ab470c600024839ae80f' }, h("tbody", { key: '1cb0ca819a6084b4afcd2eff1cadbd392992a1e7' }, this.lines.map((line, index) => (h("tr", null, h("td", { class: "line-number" }, index + 1), h("td", { class: "line", innerHTML: line || ' ' })))))))));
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
