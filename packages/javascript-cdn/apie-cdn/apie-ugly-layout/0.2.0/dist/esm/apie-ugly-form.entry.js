import { r as registerInstance, h, a as getElement } from './index-X-VOS9p3.js';
import { U as UglyFormRender } from './UglyFormRender-BBUiQBOU.js';
import { c as clone } from './FormDefinition-C1uwFN1h.js';
import './FallbackRenderInfo-3GlreNsD.js';

const apieUglyFormCss = () => `:host{display:block}form{max-height:50px;aspect-ratio:0.5}`;

const ApieUglyForm = class {
    constructor(hostRef) {
        if (new.target === ApieUglyForm)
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
        const renderInfo = new UglyFormRender();
        return h("div", null, h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), h("slot", null)));
    }
    get el() { return getElement(this); }
};
ApieUglyForm.style = apieUglyFormCss();

export { ApieUglyForm as apie_ugly_form };
