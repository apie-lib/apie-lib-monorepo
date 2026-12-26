'use strict';

var index = require('./index-Dre3AFoh.js');
var FormDefinition = require('./FormDefinition-xYDgARPJ.js');

const apieFormDefinitionCss = () => `:host{display:none!important}`;

const ApieFormDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormDefinition)
            index.registerInstance(this, hostRef);
        this.prototyped = false;
        this.status = 'idle';
    }
    async getDefinition() {
        this.status = 'building';
        const fields = await FormDefinition.toFormField(this.el.childNodes);
        this.status = 'built';
        return Promise.resolve({ fields });
    }
    render() {
        return (index.h(index.Host, { key: '86469ee77b410020043efe89fa8ef85741a73cae' }, index.h("slot", { key: '5a62c6cc6784e5474a0ef9dce696b6d2489d28c1' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormDefinition.style = apieFormDefinitionCss();

exports.apie_form_definition = ApieFormDefinition;
