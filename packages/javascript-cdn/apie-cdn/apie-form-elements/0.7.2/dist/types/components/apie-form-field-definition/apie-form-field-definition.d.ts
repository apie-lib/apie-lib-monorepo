import { SingleField, SingleFieldSettings } from '../../utils/FormDefinition';
export declare class ApieFormFieldDefinition {
    el: HTMLElement;
    name: string;
    label: string;
    types: string;
    additionalSettings?: SingleFieldSettings;
    status: string;
    prototyped: boolean;
    valueWhenMissing: any;
    allowsNull: boolean;
    emptyStringAllowed: boolean;
    required: boolean;
    optional: boolean;
    getDefinition(): Promise<SingleField>;
    render(): any;
}
