import { r as registerInstance, h, H as Host, a as getElement } from './index-X-VOS9p3.js';
import { g as getFormConstraints, a as toFormField } from './FormDefinition-C1uwFN1h.js';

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
        return (h(Host, { key: '2e53635fcc2729babc7ea850a471f6310a1dc31b' }, h("slot", { key: 'bdc60bc7f3c13836599ec32082890d25d7d1a469' })));
    }
    get el() { return getElement(this); }
};
ApieFormGroupDefinition.style = apieFormGroupDefinitionCss();

export { ApieFormGroupDefinition as apie_form_group_definition };
