import { r as registerInstance, h, a as getElement } from './index-BWp6xnIq.js';
import { G as GraphiteFormRender } from './GraphiteFormRender-DTogcKHf.js';
import { f as clone } from './FormDefinition-BNQwCL9B.js';
import './FallbackRenderInfo-p21RkcmZ.js';

const apieGraphiteFormCss = () => `:host{display:block}ion-input{padding:8px;margin:8px}form{max-height:50px;aspect-ratio:0.5}`;

const ApieGraphiteForm = class {
    constructor(hostRef) {
        if (new.target === ApieGraphiteForm)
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
        const renderInfo = new GraphiteFormRender();
        return h("div", null, h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), h("slot", null)));
    }
    get el() { return getElement(this); }
};
ApieGraphiteForm.style = apieGraphiteFormCss();

export { ApieGraphiteForm as apie_graphite_form };
