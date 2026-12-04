import { Host, h } from "@stencil/core";
import { FallbackRenderInfo } from "../../utils/FallbackRenderInfo";
export class ApieTestInput {
    constructor() {
        this.renderInfo = new FallbackRenderInfo();
        this.value = 'value';
        this.initialValue = 'value';
        this.type = 'text';
        this.disabled = false;
        this.hasClientValidationError = false;
        this.clientValidationError = false;
        this.hasServersideError = false;
        this.allowsNull = false;
        this.emptyStringAllowed = false;
        this.required = false;
        this.optional = false;
        this.touched = false;
        this.withWrapper = true;
    }
    renderField() {
        const input = {
            valueChanged: (newValue) => { this.value = newValue; },
            name: 'test',
            value: this.value,
            label: 'Test field label',
            disabled: this.disabled,
            validationResult: {
                valid: !this.hasClientValidationError,
                messages: this.clientValidationError ? [
                    {
                        message: 'Client side validation error',
                        valid: !this.hasClientValidationError,
                        serverSide: false
                    }
                ] : []
            },
            serverValidationError: this.hasServersideError ? { '': 'Server side validation error' } : {},
            renderInfo: this.renderInfo,
            currentFieldWrapper: this.withWrapper ? this.renderInfo.createFieldWrapper() : (content) => content,
            additionalSettings: {
                autocompleteUrl: this.type === 'combobox' ? '/pages/dummy.json' : null,
                streamType: 'readAsDataURL',
                options: [{ name: 'Option A', value: 'A' }, { name: 'Option B', value: "B" }],
                dateFormat: 'c',
                imageUrl: 'https://picsum.photos/200/300'
            },
            allowsNull: this.allowsNull,
            emptyStringAllowed: this.emptyStringAllowed,
            required: this.required,
            optional: this.optional,
            touched: this.touched,
            onTouched: () => this.touched = true,
        };
        return this.renderInfo.renderSingleInput([this.type], input);
    }
    renderTestField(field, name, label) {
        return (h("div", { style: { display: 'flex', width: "30%" } }, h("div", null, field), h("div", null, h("label", { htmlFor: name }, label))));
    }
    renderTypesField() {
        const options = Array.from(this.renderInfo.getAvailabeInputTypes());
        if (options.length === 0) {
            return h("input", { name: "type", value: this.type, onInput: (ev) => this.type = ev.target.value });
        }
        return h("select", { name: "type", onChange: (ev) => this.type = ev.target.value }, options.map((type) => {
            return h("option", { selected: type === this.type, onClick: () => this.type = type }, type);
        }));
    }
    renderCheckbox(name, label) {
        return this.renderTestField(h("input", { name: name, type: "checkbox", checked: this[name], onInput: (ev) => this[name] = ev.target.checked }), name, label);
    }
    render() {
        return (h(Host, { key: '308ddd7f0ccdfad8389093004753fb6527e21fd1' }, h("div", { key: '749ae7da12ecc2ba2bd7a76bde53894513d47bf0', style: { display: 'flex', flexDirection: 'column' } }, h("div", { key: '791974fc24846c4443583ed484c8885e2343130e', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' } }, this.renderTestField(this.renderTypesField(), 'type', 'Field type'), this.renderCheckbox('disabled', 'Field disabled'), this.renderCheckbox('hasServersideError', 'Has server-side validation error'), this.renderCheckbox('hasClientValidationError', 'Has client-side validation error'), this.renderCheckbox('clientValidationError', 'Has friendly validation error check'), this.renderCheckbox('touched', 'Field is touched'), this.renderCheckbox('allowsNull', 'Allows null'), this.renderCheckbox('emptyStringAllowed', 'Empty string allowed'), this.renderCheckbox('required', 'Field is required'), this.renderCheckbox('optional', 'Field can be discarded'), this.renderCheckbox('withWrapper', 'Row rendering'), this.renderTestField(h("textarea", { name: "data", onInput: (ev) => {
                try {
                    this.value = JSON.parse(ev.target.value);
                }
                catch (err) {
                    this.value = undefined;
                }
            } }, JSON.stringify(this.value)), 'data', 'Current value'), this.renderTestField(h("textarea", { name: "initial_data", onInput: (ev) => {
                try {
                    this.value = JSON.parse(ev.target.value);
                }
                catch (err) {
                    this.value = undefined;
                }
            } }, JSON.stringify(this.initialValue)), 'initial_data', 'Initial data')), h("div", { key: 'e1e6fb25c932de9f3741d86ebb842dd19c50e624' }, this.renderField()))));
    }
    static get is() { return "apie-test-input"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-test-input.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-test-input.css"]
        };
    }
    static get properties() {
        return {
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
            }
        };
    }
    static get states() {
        return {
            "value": {},
            "initialValue": {},
            "type": {},
            "disabled": {},
            "hasClientValidationError": {},
            "clientValidationError": {},
            "hasServersideError": {},
            "allowsNull": {},
            "emptyStringAllowed": {},
            "required": {},
            "optional": {},
            "touched": {},
            "withWrapper": {}
        };
    }
}
