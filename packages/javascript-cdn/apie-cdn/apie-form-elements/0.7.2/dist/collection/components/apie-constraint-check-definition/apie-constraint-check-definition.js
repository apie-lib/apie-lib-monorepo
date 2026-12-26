import { Host, h } from "@stencil/core";
export class ApieConstraintCheckDefinition {
    constructor() {
        this.inverseCheck = false;
        this.exactMatch = undefined;
        this.status = 'idle';
    }
    get constraint() {
        return {
            fieldType: 'constraint',
            message: this.message,
            inverseCheck: this.inverseCheck,
            exactMatch: this.exactMatch === undefined ? this.value : this.exactMatch,
            pattern: this.pattern,
            serverSide: this.exactMatch !== undefined,
            minLength: this.minLength,
            maxLength: this.maxLength,
        };
    }
    async getDefinition() {
        this.status = 'built';
        return Promise.resolve(this.constraint);
    }
    render() {
        return (h(Host, { key: 'f2c45cec64cb933bca2c312c1cd4d5db2575a05f' }, h("slot", { key: '8b5c53de0e97b2f6a9cc315c815b32629c28f008' })));
    }
    static get is() { return "apie-constraint-check-definition"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-constraint-check-definition.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-constraint-check-definition.css"]
        };
    }
    static get properties() {
        return {
            "value": {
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
                "reflect": true,
                "attribute": "value"
            },
            "message": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "message"
            },
            "inverseCheck": {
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
                "reflect": false,
                "attribute": "inverse-check",
                "defaultValue": "false"
            },
            "exactMatch": {
                "type": "any",
                "mutable": false,
                "complexType": {
                    "original": "string|number|null|undefined",
                    "resolved": "number | string",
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
                "attribute": "exact-match",
                "defaultValue": "undefined"
            },
            "pattern": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "pattern"
            },
            "minLength": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "min-length"
            },
            "maxLength": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max-length"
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
                    "signature": "() => Promise<Constraint>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "Constraint": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::Constraint",
                            "referenceLocation": "Constraint"
                        }
                    },
                    "return": "Promise<Constraint>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            }
        };
    }
}
