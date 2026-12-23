import { h } from "@stencil/core";
import { IonicFormRender } from "../../utils/IonicFormRender";
import { clone } from "apie-form-elements";
export class ApieIonicForm {
    constructor() {
        this.value = {};
        this.internalState = {};
        this.validationErrors = {};
        this.polymorphicFormDefinition = undefined;
    }
    render() {
        var _a;
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        const renderInfo = new IonicFormRender();
        return h("ion-card", null, h("ion-card-content", null, h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), h("slot", null))));
    }
    static get is() { return "apie-ionic-form"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-ionic-form.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-ionic-form.css"]
        };
    }
    static get properties() {
        return {
            "value": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "NestedRecord<SubmitField>",
                    "resolved": "{ [key: string]: NestedRecordField<string | number | boolean | File>; }",
                    "references": {
                        "NestedRecord": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::NestedRecord",
                            "referenceLocation": "NestedRecord"
                        },
                        "SubmitField": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::SubmitField",
                            "referenceLocation": "SubmitField"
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
            "initialValue": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "NestedRecord<SubmitField>",
                    "resolved": "{ [key: string]: NestedRecordField<string | number | boolean | File>; }",
                    "references": {
                        "NestedRecord": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::NestedRecord",
                            "referenceLocation": "NestedRecord"
                        },
                        "SubmitField": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::SubmitField",
                            "referenceLocation": "SubmitField"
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
                "setter": false
            },
            "internalState": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "NestedRecord<Primitive>",
                    "resolved": "{ [key: string]: NestedRecordField<string | number | boolean>; }",
                    "references": {
                        "NestedRecord": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::NestedRecord",
                            "referenceLocation": "NestedRecord"
                        },
                        "Primitive": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::Primitive",
                            "referenceLocation": "Primitive"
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
            "validationErrors": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "NestedRecord<string>",
                    "resolved": "string",
                    "references": {
                        "NestedRecord": {
                            "location": "import",
                            "path": "apie-form-elements/dist/types/components",
                            "id": "../apie-form-elements/dist/types/components.d.ts::NestedRecord",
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
            "polymorphicFormDefinition": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Record<string, string>",
                    "resolved": "string",
                    "references": {
                        "Record": {
                            "location": "global",
                            "id": "global::Record"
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
                "defaultValue": "undefined"
            }
        };
    }
    static get elementRef() { return "el"; }
}
