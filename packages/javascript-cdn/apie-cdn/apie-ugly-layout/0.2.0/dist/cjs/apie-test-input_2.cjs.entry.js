'use strict';

var index = require('./index-CaPCHSBp.js');
var FallbackRenderInfo = require('./FallbackRenderInfo-BZUENYXD.js');
var UglyFormRender = require('./UglyFormRender-C4kvb0lP.js');
require('./FormDefinition-DhPMeMHY.js');

const apieTestInputCss = () => `:host{display:block}`;

const ApieTestInput = class {
    constructor(hostRef) {
        if (new.target === ApieTestInput)
            index.registerInstance(this, hostRef);
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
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
        return (index.h("div", { style: { display: 'flex', width: "30%" } }, index.h("div", null, field), index.h("div", null, index.h("label", { htmlFor: name }, label))));
    }
    renderTypesField() {
        const options = Array.from(this.renderInfo.getAvailabeInputTypes());
        if (options.length === 0) {
            return index.h("input", { name: "type", value: this.type, onInput: (ev) => this.type = ev.target.value });
        }
        return index.h("select", { name: "type", onChange: (ev) => this.type = ev.target.value }, options.map((type) => {
            return index.h("option", { selected: type === this.type, onClick: () => this.type = type }, type);
        }));
    }
    renderCheckbox(name, label) {
        return this.renderTestField(index.h("input", { name: name, type: "checkbox", checked: this[name], onInput: (ev) => this[name] = ev.target.checked }), name, label);
    }
    render() {
        return (index.h(index.Host, { key: '308ddd7f0ccdfad8389093004753fb6527e21fd1' }, index.h("div", { key: '749ae7da12ecc2ba2bd7a76bde53894513d47bf0', style: { display: 'flex', flexDirection: 'column' } }, index.h("div", { key: '791974fc24846c4443583ed484c8885e2343130e', style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' } }, this.renderTestField(this.renderTypesField(), 'type', 'Field type'), this.renderCheckbox('disabled', 'Field disabled'), this.renderCheckbox('hasServersideError', 'Has server-side validation error'), this.renderCheckbox('hasClientValidationError', 'Has client-side validation error'), this.renderCheckbox('clientValidationError', 'Has friendly validation error check'), this.renderCheckbox('touched', 'Field is touched'), this.renderCheckbox('allowsNull', 'Allows null'), this.renderCheckbox('emptyStringAllowed', 'Empty string allowed'), this.renderCheckbox('required', 'Field is required'), this.renderCheckbox('optional', 'Field can be discarded'), this.renderCheckbox('withWrapper', 'Row rendering'), this.renderTestField(index.h("textarea", { name: "data", onInput: (ev) => {
                try {
                    this.value = JSON.parse(ev.target.value);
                }
                catch (err) {
                    this.value = undefined;
                }
            } }, JSON.stringify(this.value)), 'data', 'Current value'), this.renderTestField(index.h("textarea", { name: "initial_data", onInput: (ev) => {
                try {
                    this.value = JSON.parse(ev.target.value);
                }
                catch (err) {
                    this.value = undefined;
                }
            } }, JSON.stringify(this.initialValue)), 'initial_data', 'Initial data')), index.h("div", { key: 'e1e6fb25c932de9f3741d86ebb842dd19c50e624' }, this.renderField()))));
    }
};
ApieTestInput.style = apieTestInputCss();

const apieUglyTestCss = () => `:host{display:block}`;

const ApieUglyTest = class {
    constructor(hostRef) {
        if (new.target === ApieUglyTest)
            index.registerInstance(this, hostRef);
        this.renderInfo = new UglyFormRender.UglyFormRender();
    }
    render() {
        return (index.h(index.Host, { key: 'b2fbc58d689facaacc0d7d9babb3aca06f3df4ca' }, index.h("apie-test-input", { key: '1a350f209d40ab3ef230f311e8c5d34200b0e785', renderInfo: this.renderInfo })));
    }
};
ApieUglyTest.style = apieUglyTestCss();

exports.apie_test_input = ApieTestInput;
exports.apie_ugly_test = ApieUglyTest;
