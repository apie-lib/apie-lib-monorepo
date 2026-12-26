import { r as registerInstance, h, H as Host, a as getElement } from './index-X-VOS9p3.js';
import { g as getFormConstraints } from './FormDefinition-C1uwFN1h.js';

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
        return (h(Host, { key: '15dcf5707677e7f61c0c554dfd26203c6085f490' }, h("slot", { key: 'b4c1f7928d438b0615680faea024555c7884c8a2' })));
    }
    get el() { return getElement(this); }
};
ApieFormMapDefinition.style = apieFormMapDefinitionCss();

export { ApieFormMapDefinition as apie_form_map_definition };
