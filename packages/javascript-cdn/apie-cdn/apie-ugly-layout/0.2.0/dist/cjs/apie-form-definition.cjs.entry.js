'use strict';

var index = require('./index-CaPCHSBp.js');
var FormDefinition = require('./FormDefinition-DhPMeMHY.js');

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
        return (index.h(index.Host, { key: '3f96ef9fea3244078a68eba8c5f37777a1e7ef7d' }, index.h("slot", { key: '947a191fdb474ec70ee536f76299ab4f88803377' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormDefinition.style = apieFormDefinitionCss();

exports.apie_form_definition = ApieFormDefinition;
