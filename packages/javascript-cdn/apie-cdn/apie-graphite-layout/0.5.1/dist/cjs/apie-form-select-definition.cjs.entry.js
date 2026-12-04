'use strict';

var index = require('./index-Br8lHLzc.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');

const apieFormSelectDefinitionCss = () => `:host{display:block}`;

const ApieFormSelectDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormSelectDefinition)
            index.registerInstance(this, hostRef);
        this.label = null;
        this.prototyped = false;
        this.status = 'idle';
        this.instantiated = false;
    }
    connectedCallback() {
        this.instantiated = true;
    }
    disconnectedCallback() {
        this.instantiated = false;
    }
    async getDefinition() {
        const newValue = this.definitionIdList;
        this.status = 'retrieving child metadata';
        await new Promise((resolve, reject) => {
            const id = setInterval(async () => {
                if (!this.instantiated || this.definitionIdList !== newValue) {
                    clearInterval(id);
                    reject(new Error('definitionId changed or component destroyed'));
                }
                for (let definitionId of this.definitionIdList) {
                    const name = FormDefinition.toString(definitionId.value);
                    const definition = document.getElementById(name);
                    if (!definition) {
                        if (definitionId.definition) {
                            continue;
                        }
                        this.status = 'retrieving child metadata ' + definitionId.value;
                        return;
                    }
                    definitionId.definition = FormDefinition.clone(await definition.getDefinition());
                    definitionId.definition.name = this.name;
                    definitionId.definition.label = this.label;
                }
                clearInterval(id);
                resolve(this.definitionIdList);
            });
        });
        this.status = 'building';
        const constraints = await FormDefinition.getFormConstraints(this.el);
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'split',
            name: this.name,
            label: this.label,
            subFields: this.definitionIdList,
            constraints,
        });
    }
    render() {
        return (index.h(index.Host, { key: '2cfebbc63058bfe857e6ba1520e3bf2caa0e1a7d' }, index.h("slot", { key: '8534643674f3eb333a86c599781dbacf831aad13' })));
    }
    get el() { return index.getElement(this); }
};
ApieFormSelectDefinition.style = apieFormSelectDefinitionCss();

exports.apie_form_select_definition = ApieFormSelectDefinition;
