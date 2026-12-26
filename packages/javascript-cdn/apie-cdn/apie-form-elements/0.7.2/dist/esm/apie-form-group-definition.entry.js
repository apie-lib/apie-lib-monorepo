import { r as registerInstance, h, H as Host, a as getElement } from './index-BNW18ib_.js';
import { g as getFormConstraints, f as toFormField } from './FormDefinition-BGidXU9L.js';

const apieFormGroupDefinitionCss = () => `:host{display:none!important}`;

const ApieFormGroupDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormGroupDefinition)
            registerInstance(this, hostRef);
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
        const constraints = await getFormConstraints(this.el);
        const fields = await toFormField(this.el.childNodes);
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
        return (h(Host, { key: 'ca91f1386b2395fef9d593629e514c24706f02c9' }, h("slot", { key: 'acef7cb4c2883e6c76cd097b4d3179d2e63516e0' })));
    }
    get el() { return getElement(this); }
};
ApieFormGroupDefinition.style = apieFormGroupDefinitionCss();

export { ApieFormGroupDefinition as apie_form_group_definition };
