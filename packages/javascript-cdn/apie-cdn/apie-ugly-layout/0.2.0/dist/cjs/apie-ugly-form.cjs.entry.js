'use strict';

var index = require('./index-CaPCHSBp.js');
var UglyFormRender = require('./UglyFormRender-C4kvb0lP.js');
var FormDefinition = require('./FormDefinition-DhPMeMHY.js');
require('./FallbackRenderInfo-BZUENYXD.js');

const apieUglyFormCss = () => `:host{display:block}form{max-height:50px;aspect-ratio:0.5}`;

const ApieUglyForm = class {
    constructor(hostRef) {
        if (new.target === ApieUglyForm)
            index.registerInstance(this, hostRef);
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
        const renderInfo = new UglyFormRender.UglyFormRender();
        return index.h("div", null, index.h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : FormDefinition.clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), index.h("slot", null)));
    }
    get el() { return index.getElement(this); }
};
ApieUglyForm.style = apieUglyFormCss();

exports.apie_ugly_form = ApieUglyForm;
