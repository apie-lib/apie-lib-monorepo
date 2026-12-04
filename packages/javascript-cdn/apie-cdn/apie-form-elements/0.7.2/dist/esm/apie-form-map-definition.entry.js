import { r as registerInstance, h, H as Host, a as getElement } from './index-BNW18ib_.js';
import { g as getFormConstraints } from './FormDefinition-BGidXU9L.js';

const apieFormMapDefinitionCss = () => `:host{display:none!important}`;

const ApieFormMapDefinition = class {
    constructor(hostRef) {
        if (new.target === ApieFormMapDefinition)
            registerInstance(this, hostRef);
        this.label = null;
        this.prototyped = false;
        this.status = 'idle';
        this.valueWhenMissing = {};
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
        const constraints = await getFormConstraints(this.el);
        const subformDefinition = await definition.getDefinition();
        this.status = 'built';
        return Promise.resolve({
            fieldType: 'map',
            name: this.name,
            label: this.label,
            subField: subformDefinition,
            valueWhenMissing: this.valueWhenMissing,
            types: ['group'],
            constraints,
        });
    }
    render() {
        return (h(Host, { key: 'd4dfedeb6824d10b73aa4f51cf74a3630dbe43e9' }, h("slot", { key: '4b6b5590303f0d7efaf597d0696f89645899a232' })));
    }
    get el() { return getElement(this); }
};
ApieFormMapDefinition.style = apieFormMapDefinitionCss();

export { ApieFormMapDefinition as apie_form_map_definition };
