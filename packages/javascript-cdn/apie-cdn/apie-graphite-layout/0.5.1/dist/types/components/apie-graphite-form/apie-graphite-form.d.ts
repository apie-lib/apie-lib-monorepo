import type { NestedRecord, Primitive, SubmitField } from 'apie-form-elements/dist/types/components';
export declare class ApieGraphiteForm {
    el: HTMLElement;
    value: NestedRecord<SubmitField>;
    initialValue?: NestedRecord<SubmitField>;
    internalState: NestedRecord<Primitive>;
    validationErrors: NestedRecord<string>;
    polymorphicFormDefinition?: Record<string, string>;
    render(): any;
}
