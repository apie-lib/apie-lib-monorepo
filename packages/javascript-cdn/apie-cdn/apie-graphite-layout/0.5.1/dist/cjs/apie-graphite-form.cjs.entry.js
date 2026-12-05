'use strict';

var index = require('./index-Br8lHLzc.js');
var GraphiteFormRender = require('./GraphiteFormRender-B4pjfmtJ.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');
require('./FallbackRenderInfo-BczJ4Diw.js');

const apieGraphiteFormCss = () => `:host{display:block}ion-input{padding:8px;margin:8px}form{max-height:50px;aspect-ratio:0.5}`;

const ApieGraphiteForm = class {
    constructor(hostRef) {
        if (new.target === ApieGraphiteForm)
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
        const renderInfo = new GraphiteFormRender.GraphiteFormRender();
        return index.h("div", null, index.h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : FormDefinition.clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), index.h("slot", null)));
    }
    get el() { return index.getElement(this); }
};
ApieGraphiteForm.style = apieGraphiteFormCss();

exports.apie_graphite_form = ApieGraphiteForm;
