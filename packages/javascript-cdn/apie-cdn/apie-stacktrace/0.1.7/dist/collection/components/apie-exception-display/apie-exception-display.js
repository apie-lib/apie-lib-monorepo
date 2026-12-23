import { h } from "@stencil/core";
export class ApieExceptionDisplay {
    constructor() {
        this.message = undefined;
        this.code = undefined;
        this.phpClassName = undefined;
        this.trace = undefined;
        this.phpVersion = undefined;
        this.clamped = true;
    }
    render() {
        return (h("div", null, h("section", null, h("div", { class: "stretch-exception-display" }, h("main", null, h("div", { class: "overflow-hidden" }, h("div", { class: "exception-message-block" }, h("header", { class: "exception-type" }, this.phpClassName && h("apie-class-display", { phpClassName: this.phpClassName }), this.phpVersion && h("div", { class: "php-version" }, h("span", null, h("span", { class: "tracking-wider" }, "PHP"), "\u00A0", this.phpVersion))), h("div", { class: "exception-message", onClick: () => this.clamped = !this.clamped }, h("div", { class: this.clamped ? "clamped-message" : "" }, this.message)))))))));
    }
    static get is() { return "apie-exception-display"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-exception-display.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-exception-display.css"]
        };
    }
    static get properties() {
        return {
            "message": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "message",
                "reflect": true
            },
            "code": {
                "type": "number",
                "mutable": true,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "code",
                "reflect": true
            },
            "phpClassName": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "php-class-name",
                "reflect": true
            },
            "trace": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "WrappedErrorTraceList",
                    "resolved": "WrappedErrorTrace[]",
                    "references": {
                        "WrappedErrorTraceList": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::WrappedErrorTraceList"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                }
            },
            "phpVersion": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "php-version",
                "reflect": true
            }
        };
    }
    static get states() {
        return {
            "clamped": {}
        };
    }
}
//# sourceMappingURL=apie-exception-display.js.map
