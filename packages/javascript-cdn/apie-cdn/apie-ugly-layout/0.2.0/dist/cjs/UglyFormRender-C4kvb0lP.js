'use strict';

var FallbackRenderInfo = require('./FallbackRenderInfo-BZUENYXD.js');

/*import { h, VNode }  from '@stencil/core';*/
/*import { InputState, FallbackRenderInfo, RenderInfo, toString, toArray, toFileList, toEmptyFileList, FormGroupState, FormListRowState, FormListRowAddState, SubmitButtonState, createErrorMessage } from 'apie-form-elements';*/
class UglyFormRender extends FallbackRenderInfo.RenderInfo {
    constructor() {
        super(new FallbackRenderInfo.FallbackRenderInfo());
        this.singleInputRenderers = {};
    }
    createFieldWrapper() {
        return this.parent.createFieldWrapper();
    }
}

exports.UglyFormRender = UglyFormRender;
