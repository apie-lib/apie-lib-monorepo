import { r as registerInstance, h, d as getElement } from './index-DbNvqFqw.js';
import { I as IonicFormRender } from './IonicFormRender-DYynTovP.js';
import { f as clone } from './FormDefinition-y6-YhZJS.js';
import './FallbackRenderInfo-DvgmzKS5.js';

const apieIonicFormCss = () => `:host{display:block}ion-input{padding:8px;margin:8px}form{max-height:50px;aspect-ratio:0.5}`;

const ApieIonicForm = class {
    constructor(hostRef) {
        if (new.target === ApieIonicForm)
            registerInstance(this, hostRef);
        this.value = {};
        this.internalState = {};
        this.validationErrors = {};
        this.polymorphicFormDefinition = undefined;
    }
    render() {
        var _a;
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        const renderInfo = new IonicFormRender();
        return h("ion-card", null, h("ion-card-content", null, h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), h("slot", null))));
    }
    get el() { return getElement(this); }
};
ApieIonicForm.style = apieIonicFormCss();

export { ApieIonicForm as apie_ionic_form };
