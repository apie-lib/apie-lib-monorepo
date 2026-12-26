import { Host, h } from "@stencil/core";
import { marked } from "marked";
import DOMPurify from "dompurify";
/**
 * Renders a markdown string as sanitized html.
 */
export class ApieMarkdownRender {
    constructor() {
        /**
         * Markdown source to render.
         */
        this.markdown = '';
    }
    toHtml() {
        var _a;
        return DOMPurify.sanitize(marked.parse((_a = this.markdown) !== null && _a !== void 0 ? _a : '', { async: false }));
    }
    render() {
        return (h(Host, { key: '3521a6bc390a7d99c2f4ef454d2e50586dfe1374' }, h("div", { key: 'a4067ae7e3e8bb14b6faee21aa70ccb412de7c20', class: "markdown", innerHTML: this.toHtml() })));
    }
    static get is() { return "apie-markdown-render"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-markdown-render.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-markdown-render.css"]
        };
    }
    static get properties() {
        return {
            "markdown": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Markdown source to render."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "markdown",
                "defaultValue": "''"
            }
        };
    }
}
