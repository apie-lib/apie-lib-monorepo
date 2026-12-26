import { r as registerInstance, h, H as Host, a as getElement } from './index-BNW18ib_.js';
import { f as toFormField } from './FormDefinition-BGidXU9L.js';

const apieFormDefinitionCss = () => `:host{display:none!important}`;

const ApieFormDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormDefinition)
            registerInstance(this, hostRef);
        this.prototyped = false;
        this.status = 'idle';
    }
    async getDefinition() {
        this.status = 'building';
        const fields = await toFormField(this.el.childNodes);
        this.status = 'built';
        return Promise.resolve({ fields });
    }
    render() {
        return (h(Host, { key: '86469ee77b410020043efe89fa8ef85741a73cae' }, h("slot", { key: '5a62c6cc6784e5474a0ef9dce696b6d2489d28c1' })));
    }
    get el() { return getElement(this); }
};
ApieFormDefinition.style = apieFormDefinitionCss();

export { ApieFormDefinition as apie_form_definition };
