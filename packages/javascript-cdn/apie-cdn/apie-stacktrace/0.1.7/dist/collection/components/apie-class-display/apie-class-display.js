import { h } from "@stencil/core";
export class ApieClassDisplay {
    constructor() {
        this.phpClassName = undefined;
    }
    render() {
        const parts = this.phpClassName.split('\\');
        const lastIndex = parts.length - 1;
        return (h("div", { class: "php-class-container" }, parts.map((part, index) => (h("span", { class: "php-class-part", key: index }, part, " ", index !== lastIndex && h("span", null, "\u2009\\\u2009"))))));
    }
    static get is() { return "apie-class-display"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-class-display.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-class-display.css"]
        };
    }
    static get properties() {
        return {
            "phpClassName": {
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
                "attribute": "php-class-name",
                "reflect": false
            }
        };
    }
}
//# sourceMappingURL=apie-class-display.js.map
