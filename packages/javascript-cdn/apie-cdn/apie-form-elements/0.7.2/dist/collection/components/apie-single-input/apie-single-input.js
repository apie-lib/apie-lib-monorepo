import { Host, h } from "@stencil/core";
import { toString } from "../../utils/utils";
import { FallbackRenderInfo } from "../../utils/FallbackRenderInfo";
export class ApieSingleInput {
    constructor() {
        this.label = null;
        this.types = '';
        this.renderInfo = new FallbackRenderInfo();
        this.additionalSettings = {};
        this.serverValidationError = {};
        this.internalState = {};
        this.allowsNull = false;
        this.emptyStringAllowed = false;
        this.required = false;
        this.optional = false;
        this.isTouched = false;
        this.validationResult = {
            valid: true,
            messages: []
        };
    }
    sanitizeInput(newValue) {
        if (newValue === '') {
            if (!this.emptyStringAllowed && this.allowsNull) {
                return null;
            }
        }
        if (newValue === null) {
            if (!this.allowsNull && this.emptyStringAllowed) {
                return '';
            }
        }
        return newValue;
    }
    renderInput() {
        if (this.value === undefined) {
            Promise.resolve().then(() => {
                this.triggerChange.emit({ name: this.name, value: this.sanitizeInput(null) });
            });
        }
        return this.renderInfo.renderSingleInput(this.types.split(','), {
            name: this.name,
            label: this.label,
            value: this.value,
            additionalSettings: this.additionalSettings,
            valueChanged: (newValue) => {
                newValue = this.sanitizeInput(newValue);
                if (newValue !== this.value) {
                    this.value = newValue;
                    this.triggerChange.emit({ name: this.name, value: newValue });
                }
            },
            validationResult: this.validationResult,
            serverValidationError: this.serverValidationError,
            renderInfo: this.renderInfo,
            currentFieldWrapper: this.renderInfo.createFieldWrapper(),
            allowsNull: this.allowsNull,
            emptyStringAllowed: this.emptyStringAllowed,
            optional: this.optional,
            required: this.required,
            touched: this.isTouched,
            onTouched: () => { this.isTouched = true; this.touched.emit(); },
            internalState: toString(this.internalState),
            internalStateChanged: (newValue) => {
                this.internalState = newValue;
                this.internalStateChanged.emit(this.internalState);
            }
        });
    }
    render() {
        return (h(Host, { key: '5dc6606dfd58ed36edb6f1dc1d9e5b9bc3d3ae6b' }, this.renderInput(), h("slot", { key: 'c325f52c80abca85db0242b0a80ecc3b0c10598a' })));
    }
    static get is() { return "apie-single-input"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-single-input.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-single-input.css"]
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
                "reflect": true,
                "attribute": "name"
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string | null",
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
                "attribute": "label",
                "defaultValue": "null"
            },
            "value": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string | null",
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
            "types": {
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
                "attribute": "types",
                "defaultValue": "''"
            },
            "renderInfo": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RenderInfo",
                    "resolved": "RenderInfo",
                    "references": {
                        "RenderInfo": {
                            "location": "import",
                            "path": "../../utils/RenderInfo",
                            "id": "src/utils/RenderInfo.tsx::RenderInfo",
                            "referenceLocation": "RenderInfo"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "new FallbackRenderInfo()"
            },
            "additionalSettings": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "SingleFieldSettings",
                    "resolved": "SingleFieldSettings",
                    "references": {
                        "SingleFieldSettings": {
                            "location": "import",
                            "path": "../../components",
                            "id": "src/components.d.ts::SingleFieldSettings",
                            "referenceLocation": "SingleFieldSettings"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "{}"
            },
            "serverValidationError": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "NestedRecord<string>",
                    "resolved": "string",
                    "references": {
                        "NestedRecord": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::NestedRecord",
                            "referenceLocation": "NestedRecord"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "{}"
            },
            "internalState": {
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
                "attribute": "internal-state",
                "defaultValue": "{}"
            },
            "allowsNull": {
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
                "attribute": "allows-null",
                "defaultValue": "false"
            },
            "emptyStringAllowed": {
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
                "attribute": "empty-string-allowed",
                "defaultValue": "false"
            },
            "required": {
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
                "attribute": "required",
                "defaultValue": "false"
            },
            "optional": {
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
                "attribute": "optional",
                "defaultValue": "false"
            },
            "validationResult": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "ValidationResult",
                    "resolved": "ValidationResult",
                    "references": {
                        "ValidationResult": {
                            "location": "import",
                            "path": "../../utils/FormDefinition",
                            "id": "src/utils/FormDefinition.ts::ValidationResult",
                            "referenceLocation": "ValidationResult"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "{\n    valid: true,\n    messages: []\n  }"
            }
        };
    }
    static get states() {
        return {
            "isTouched": {}
        };
    }
    static get events() {
        return [{
                "method": "internalStateChanged",
                "name": "internalStateChanged",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "any",
                    "resolved": "any",
                    "references": {}
                }
            }, {
                "method": "touched",
                "name": "touched",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ChangeEvent",
                    "resolved": "ChangeEvent",
                    "references": {
                        "ChangeEvent": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::ChangeEvent",
                            "referenceLocation": "ChangeEvent"
                        }
                    }
                }
            }, {
                "method": "triggerChange",
                "name": "triggerChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ChangeEvent",
                    "resolved": "ChangeEvent",
                    "references": {
                        "ChangeEvent": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::ChangeEvent",
                            "referenceLocation": "ChangeEvent"
                        }
                    }
                }
            }, {
                "method": "valueRemoved",
                "name": "valueRemoved",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "complexType": {
                    "original": "ChangeEvent",
                    "resolved": "ChangeEvent",
                    "references": {
                        "ChangeEvent": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::ChangeEvent",
                            "referenceLocation": "ChangeEvent"
                        }
                    }
                }
            }];
    }
}
