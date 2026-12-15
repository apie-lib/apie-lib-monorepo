import { Host, h } from "@stencil/core";
import { getFormConstraints, toFormField } from "../../utils/FormDefinition";
export class ApieFormGroupDefinition {
    constructor() {
        this.label = null;
        this.prototyped = false;
        this.status = 'idle';
        this.valueWhenMissing = null;
    }
    getEffectiveValueWhenMissing(fields) {
        if (this.valueWhenMissing) {
            return this.valueWhenMissing;
        }
        const result = {};
        for (let field of fields) {
            result[field.name] = field.valueWhenMissing;
        }
        return result;
    }
    async getDefinition() {
        this.status = 'building';
        const constraints = await getFormConstraints(this.el);
        const fields = await toFormField(this.el.childNodes);
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'group',
            name: this.name,
            label: this.label,
            fields,
            valueWhenMissing: this.getEffectiveValueWhenMissing(fields),
            types: ['group'],
            constraints,
        });
    }
    render() {
        return (h(Host, { key: '2e53635fcc2729babc7ea850a471f6310a1dc31b' }, h("slot", { key: 'bdc60bc7f3c13836599ec32082890d25d7d1a469' })));
    }
    static get is() { return "apie-form-group-definition"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-form-group-definition.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-form-group-definition.css"]
        };
    }
    static get properties() {
        return {
            "name": {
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "name"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string|null",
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
                "reflect": false,
                "attribute": "label",
                "defaultValue": "null"
            },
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
            },
            "valueWhenMissing": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "any",
                    "resolved": "any",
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
                "attribute": "value-when-missing",
                "defaultValue": "null"
            }
        };
    }
    static get methods() {
        return {
            "getDefinition": {
                "complexType": {
                    "signature": "() => Promise<FormGroupField>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "FormGroupField": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::FormGroupField",
                            "referenceLocation": "FormGroupField"
                        },
                        "FormField": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::FormField",
                            "referenceLocation": "FormField"
                        }
                    },
                    "return": "Promise<FormGroupField>"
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
