'use strict';

var index = require('./index-C12yz2Jc.js');
var IonicFormRender = require('./IonicFormRender-BPJOx5-Z.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');
require('./FallbackRenderInfo-9dOxK-IV.js');

const apieIonicFormCss = () => `:host{display:block}ion-input{padding:8px;margin:8px}form{max-height:50px;aspect-ratio:0.5}`;

const ApieIonicForm = class {
    constructor(hostRef) {
        if (new.target === ApieIonicForm)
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
        const renderInfo = new IonicFormRender.IonicFormRender();
        return index.h("ion-card", null, index.h("ion-card-content", null, index.h("apie-form", Object.assign({ value: this.value, initialValue: (_a = this.initialValue) !== null && _a !== void 0 ? _a : FormDefinition.clone(this.value), internalState: this.internalState, validationErrors: this.validationErrors, renderInfo: renderInfo, polymorphicFormDefinition: this.polymorphicFormDefinition }, attributes), index.h("slot", null))));
    }
    get el() { return index.getElement(this); }
};
ApieIonicForm.style = apieIonicFormCss();

exports.apie_ionic_form = ApieIonicForm;
