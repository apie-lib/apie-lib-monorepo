import { Host, h } from "@stencil/core";
import "../apie-exception-display/apie-exception-display";
export class ApieStacktrace {
    constructor() {
        this.exceptions = undefined;
        this.phpVersion = undefined;
    }
    render() {
        if (this.exceptions) {
            return (h(Host, null, this.exceptions.map((value, index) => {
                return ([
                    h("apie-exception-display", { key: index, message: value.message, phpVersion: index ? null : this.phpVersion, phpClassName: value.class, code: value.code }),
                    value.trace && h("apie-stack-display", { trace: value.trace }),
                ]);
            })));
        }
        return (h(Host, null, h("slot", null)));
    }
    static get is() { return "apie-stacktrace"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-stacktrace.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-stacktrace.css"]
        };
    }
    static get properties() {
        return {
            "exceptions": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "Array<WrappedError>",
                    "resolved": "WrappedError[]",
                    "references": {
                        "Array": {
                            "location": "global",
                            "id": "global::Array"
                        },
                        "WrappedError": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::WrappedError"
                        }
                    }
                },
                "required": false,
                "optional": false,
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
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "attribute": "php-version",
                "reflect": true
            }
        };
    }
}
//# sourceMappingURL=apie-stacktrace.js.map
