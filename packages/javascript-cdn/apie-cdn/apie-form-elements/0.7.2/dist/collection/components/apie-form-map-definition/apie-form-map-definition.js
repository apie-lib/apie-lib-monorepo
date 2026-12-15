import { Host, h } from "@stencil/core";
import { getFormConstraints } from "../../utils/FormDefinition";
export class ApieFormMapDefinition {
    constructor() {
        this.label = null;
        this.prototyped = false;
        this.status = 'idle';
        this.valueWhenMissing = {};
        this.instantiated = false;
    }
    connectedCallback() {
        this.instantiated = true;
    }
    disconnectedCallback() {
        this.instantiated = false;
    }
    async getDefinition() {
        const newValue = this.definitionId;
        this.status = 'retrieving child metadata';
        const definition = await new Promise((resolve, reject) => {
            const id = setInterval(() => {
                if (!this.instantiated || this.definitionId !== newValue) {
                    clearInterval(id);
                    reject(new Error('definitionId changed or component destroyed'));
                }
                const definition = document.getElementById(this.definitionId);
                if (definition) {
                    clearInterval(id);
                    resolve(definition);
                }
            });
        });
        this.status = 'building';
        const constraints = await getFormConstraints(this.el);
        const subformDefinition = await definition.getDefinition();
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'map',
            name: this.name,
            label: this.label,
            subField: subformDefinition,
            valueWhenMissing: this.valueWhenMissing,
            types: ['group'],
            constraints,
        });
    }
    render() {
        return (h(Host, { key: 'd4dfedeb6824d10b73aa4f51cf74a3630dbe43e9' }, h("slot", { key: '4b6b5590303f0d7efaf597d0696f89645899a232' })));
    }
    static get is() { return "apie-form-map-definition"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-form-map-definition.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-form-map-definition.css"]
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
            "definitionId": {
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
                "attribute": "definition-id"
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
                "defaultValue": "{}"
            }
        };
    }
    static get methods() {
        return {
            "getDefinition": {
                "complexType": {
                    "signature": "() => Promise<FieldMap>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "FieldMap": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::FieldMap",
                            "referenceLocation": "FieldMap"
                        }
                    },
                    "return": "Promise<FieldMap>"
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
