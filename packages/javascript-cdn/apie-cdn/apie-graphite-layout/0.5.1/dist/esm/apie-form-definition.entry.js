import { r as registerInstance, h, H as Host, a as getElement } from './index-BWp6xnIq.js';
import { e as toFormField } from './FormDefinition-BNQwCL9B.js';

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
        return (h(Host, { key: '3f96ef9fea3244078a68eba8c5f37777a1e7ef7d' }, h("slot", { key: '947a191fdb474ec70ee536f76299ab4f88803377' })));
    }
    get el() { return getElement(this); }
};
ApieFormDefinition.style = apieFormDefinitionCss();

export { ApieFormDefinition as apie_form_definition };
