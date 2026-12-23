import { R as RenderInfo, F as FallbackRenderInfo } from './FallbackRenderInfo-3GlreNsD.js';

/*import { h, VNode }  from '@stencil/core';*/
/*import { InputState, FallbackRenderInfo, RenderInfo, toString, toArray, toFileList, toEmptyFileList, FormGroupState, FormListRowState, FormListRowAddState, SubmitButtonState, createErrorMessage } from 'apie-form-elements';*/
class UglyFormRender extends RenderInfo {
    constructor() {
        super(new FallbackRenderInfo());
        this.singleInputRenderers = {};
    }
    createFieldWrapper() {
        return this.parent.createFieldWrapper();
    }
}

export { UglyFormRender as U };
