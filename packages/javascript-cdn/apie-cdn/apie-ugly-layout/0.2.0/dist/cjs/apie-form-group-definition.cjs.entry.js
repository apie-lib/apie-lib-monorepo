'use strict';

var index = require('./index-CaPCHSBp.js');
var FormDefinition = require('./FormDefinition-DhPMeMHY.js');

const apieFormGroupDefinitionCss = () => `:host{display:none!important}`;

const ApieFormGroupDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormGroupDefinition)
            index.registerInstance(this, hostRef);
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
        const constraints = await FormDefinition.getFormConstraints(this.el);
        const fields = await FormDefinition.toFormField(this.el.childNodes);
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
        return (index.h(index.Host, { key: 'ca91f1386b2395fef9d593629e514c24706f02c9' }, index.h("slot", { key: 'acef7cb4c2883e6c76cd097b4d3179d2e63516e0' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormGroupDefinition.style = apieFormGroupDefinitionCss();

exports.apie_form_group_definition = ApieFormGroupDefinition;
