import { FormSelectOption, FieldSplit } from '../../utils/FormDefinition';
export declare class ApieFormSelectDefinition {
    el: HTMLElement;
    name: string;
    label: string | null;
    definitionIdList: Array<FormSelectOption>;
    prototyped: boolean;
    status: string;
    instantiated: boolean;
    connectedCallback(): void;
    disconnectedCallback(): void;
    getDefinition(): Promise<FieldSplit>;
    render(): any;
}
