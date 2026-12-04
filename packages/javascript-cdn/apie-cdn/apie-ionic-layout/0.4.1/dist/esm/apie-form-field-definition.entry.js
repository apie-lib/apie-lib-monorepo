import { r as registerInstance, h, H as Host, d as getElement } from './index-DbNvqFqw.js';
import { g as getFormConstraints } from './FormDefinition-y6-YhZJS.js';

const apieFormFieldDefinitionCss = () => `:host{display:none!important}`;

const ApieFormFieldDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormFieldDefinition)
            registerInstance(this, hostRef);
        this.types = 'text';
        this.additionalSettings = {};
        this.status = 'idle';
        this.prototyped = false;
        this.valueWhenMissing = null;
        this.allowsNull = false;
        this.emptyStringAllowed = false;
        this.required = false;
        this.optional = false;
    }
    async getDefinition() {
        this.status = 'building';
        const constraints = await getFormConstraints(this.el);
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'single',
            name: this.name,
            label: this.label,
            optional: this.optional,
            types: this.types.split(','),
            valueWhenMissing: this.valueWhenMissing,
            additionalSettings: this.additionalSettings,
            allowsNull: this.allowsNull,
            emptyStringAllowed: this.emptyStringAllowed,
            required: this.required,
            constraints,
        });
    }
    render() {
        return (h(Host, { key: '1a93b12513b11745cb62c2aa4f79ae8869fde349' }, h("slot", { key: '3ab51cc6b52abcdbf1afd29b12eaaa71ace5eef7' })));
    }
    get el() { return getElement(this); }
};
ApieFormFieldDefinition.style = apieFormFieldDefinitionCss();

export { ApieFormFieldDefinition as apie_form_field_definition };
