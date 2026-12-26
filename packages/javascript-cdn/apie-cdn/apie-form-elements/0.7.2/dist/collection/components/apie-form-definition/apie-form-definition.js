import { Host, h } from "@stencil/core";
import { toFormField } from "../../utils/FormDefinition";
export class ApieFormDefinition {
    constructor() {
        this.prototyped = false;
        this.status = 'idle';
    }
    async getDefinition() {
        this.status = 'building';
        const fields = await toFormField(this.el.childNodes);
        this.status = 'built';
        return Promise.resolve({ fields });
    }
    render() {
        return (h(Host, { key: '86469ee77b410020043efe89fa8ef85741a73cae' }, h("slot", { key: '5a62c6cc6784e5474a0ef9dce696b6d2489d28c1' })));
    }
    static get is() { return "apie-form-definition"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-form-definition.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-form-definition.css"]
        };
    }
    static get properties() {
        return {
            "prototyped": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "prototyped",
                "defaultValue": "false"
            },
            "status": {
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
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "status",
                "defaultValue": "'idle'"
            }
        };
    }
    static get methods() {
        return {
            "getDefinition": {
                "complexType": {
                    "signature": "() => Promise<FormDefinition>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "FormDefinition": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::FormDefinition",
                            "referenceLocation": "FormDefinition"
                        },
                        "FormField": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::FormField",
                            "referenceLocation": "FormField"
                        }
                    },
                    "return": "Promise<FormDefinition>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
}
