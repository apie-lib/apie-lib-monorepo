'use strict';

var index = require('./index-CaPCHSBp.js');
var FormDefinition = require('./FormDefinition-DhPMeMHY.js');

const apieFormFieldDefinitionCss = () => `:host{display:none!important}`;

const ApieFormFieldDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormFieldDefinition)
            index.registerInstance(this, hostRef);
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
        const constraints = await FormDefinition.getFormConstraints(this.el);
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
        return (index.h(index.Host, { key: '4c984bee59e11095397d0321950f686dd255dbc5' }, index.h("slot", { key: 'dcdfceb23fc834c14c9b406aca6884754ee31e6c' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormFieldDefinition.style = apieFormFieldDefinitionCss();

exports.apie_form_field_definition = ApieFormFieldDefinition;
