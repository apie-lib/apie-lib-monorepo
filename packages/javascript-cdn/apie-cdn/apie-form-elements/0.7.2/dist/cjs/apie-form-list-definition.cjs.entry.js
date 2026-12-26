'use strict';

var index = require('./index-Dre3AFoh.js');
var FormDefinition = require('./FormDefinition-xYDgARPJ.js');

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
        return (index.h(index.Host, { key: 'e00a23945860661aab8be8e5b1053143615d7888' }, index.h("slot", { key: 'b8285b0a946d91e399af60621de3a148a309358a' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormListDefinition.style = apieFormListDefinitionCss();

exports.apie_form_list_definition = ApieFormListDefinition;
