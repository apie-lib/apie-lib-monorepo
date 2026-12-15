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
        return (h(Host, { key: '3f96ef9fea3244078a68eba8c5f37777a1e7ef7d' }, h("slot", { key: '947a191fdb474ec70ee536f76299ab4f88803377' })));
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
