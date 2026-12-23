import { h } from "@stencil/core";
export class ApieRenderCode {
    constructor() {
        this.code = undefined;
        this.highlightLine = undefined;
        this.linesToDisplay = 12;
        this.lines = undefined;
    }
    componentWillLoad() {
        this.lines = this.code.split('\n');
    }
    getFirstLineNumber() {
        if (!this.highlightLine) {
            return 1;
        }
        return Math.max(1, Math.min(this.highlightLine - Math.ceil(this.linesToDisplay / 2) + 1, this.lines.length - this.linesToDisplay));
    }
    getLinesToRender() {
        const firstLine = this.getFirstLineNumber();
        return this.lines.slice(firstLine - 1, firstLine - 1 + this.linesToDisplay);
    }
    render() {
        return (h("div", null, h("pre", { class: "code-container" }, this.getLinesToRender().map((line, index) => (h("code", { class: { 'highlighted': index + this.getFirstLineNumber() === this.highlightLine } }, `${index + this.getFirstLineNumber()}. ${line}`))))));
    }
    static get is() { return "apie-render-code"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-render-code.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-render-code.css"]
        };
    }
    static get properties() {
        return {
            "code": {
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
                    "text": ""
                },
                "attribute": "code",
                "reflect": false
            },
            "highlightLine": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "highlight-line",
                "reflect": false
            },
            "linesToDisplay": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "lines-to-display",
                "reflect": false,
                "defaultValue": "12"
            }
        };
    }
    static get states() {
        return {
            "lines": {}
        };
    }
}
//# sourceMappingURL=apie-render-code.js.map
