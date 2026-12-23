'use strict';

var index = require('./index-Br8lHLzc.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');

const apieFormListDefinitionCss = () => `:host{display:none!important}`;

const ApieFormListDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormListDefinition)
            index.registerInstance(this, hostRef);
        this.label = null;
        this.prototyped = false;
        this.status = 'idle';
        this.valueWhenMissing = [];
        this.instantiated = false;
    }
    connectedCallback() {
        this.instantiated = true;
    }
    disconnectedCallback() {
        this.instantiated = false;
    }
    async getDefinition() {
        const newValue = this.definitionId;
        this.status = 'retrieving child metadata';
        const definition = await new Promise((resolve, reject) => {
            const id = setInterval(() => {
                if (!this.instantiated || this.definitionId !== newValue) {
                    clearInterval(id);
                    reject(new Error('definitionId changed or component destroyed'));
                }
                const definition = document.getElementById(this.definitionId);
                if (definition) {
                    clearInterval(id);
                    resolve(definition);
                }
            });
        });
        this.status = 'building';
        const constraints = await FormDefinition.getFormConstraints(this.el);
        const subformDefinition = await definition.getDefinition();
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'list',
            name: this.name,
            label: this.label,
            subField: subformDefinition,
            unique: false,
            valueWhenMissing: this.valueWhenMissing,
            types: ['group'],
            constraints,
        });
    }
    render() {
        return (index.h(index.Host, { key: '6fc70aa7166a8180fd2f09788410f66cfb79cfc5' }, index.h("slot", { key: '7c7f55f20e1a9a6531848d5675e401b38a0f3400' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormListDefinition.style = apieFormListDefinitionCss();

exports.apie_form_list_definition = ApieFormListDefinition;
