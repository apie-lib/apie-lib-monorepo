import { r as registerInstance, h, H as Host, a as getElement } from './index-X-VOS9p3.js';
import { t as toString, c as clone, g as getFormConstraints } from './FormDefinition-C1uwFN1h.js';

const apieFormSelectDefinitionCss = () => `:host{display:block}`;

const ApieFormSelectDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormSelectDefinition)
            registerInstance(this, hostRef);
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
                    const name = toString(definitionId.value);
                    const definition = document.getElementById(name);
                    if (!definition) {
                        if (definitionId.definition) {
                            continue;
                        }
                        this.status = 'retrieving child metadata ' + definitionId.value;
                        return;
                    }
                    definitionId.definition = clone(await definition.getDefinition());
                    definitionId.definition.name = this.name;
                    definitionId.definition.label = this.label;
                }
                clearInterval(id);
                resolve(this.definitionIdList);
            });
        });
        this.status = 'building';
        const constraints = await getFormConstraints(this.el);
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
        return (h(Host, { key: 'bcedc189095b666a5e72ca190266aae1520e7291' }, h("slot", { key: 'a2883731c4ec70e8a01ab946e330c4c32bfc4d81' })));
    }
    get el() { return getElement(this); }
};
ApieFormSelectDefinition.style = apieFormSelectDefinitionCss();

export { ApieFormSelectDefinition as apie_form_select_definition };
