import { r as registerInstance, h, H as Host } from './index-X-VOS9p3.js';
import { F as FallbackRenderInfo } from './FallbackRenderInfo-3GlreNsD.js';
import { U as UglyFormRender } from './UglyFormRender-BBUiQBOU.js';
import './FormDefinition-C1uwFN1h.js';

const apieTestInputCss = () => `:host{display:block}`;

const ApieTestInput = class {
    constructor(hostRef) {
        if (new.target === ApieTestInput)
            registerInstance(this, hostRef);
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
};
ApieTestInput.style = apieTestInputCss();

const apieUglyTestCss = () => `:host{display:block}`;

const ApieUglyTest = class {
    constructor(hostRef) {
        if (new.target === ApieUglyTest)
            registerInstance(this, hostRef);
        this.renderInfo = new UglyFormRender();
    }
    render() {
        return (h(Host, { key: 'b2fbc58d689facaacc0d7d9babb3aca06f3df4ca' }, h("apie-test-input", { key: '1a350f209d40ab3ef230f311e8c5d34200b0e785', renderInfo: this.renderInfo })));
    }
};
ApieUglyTest.style = apieUglyTestCss();

export { ApieTestInput as apie_test_input, ApieUglyTest as apie_ugly_test };
