import { FormGroupField } from '../../utils/FormDefinition';
export declare class ApieFormGroupDefinition {
    name: string;
    label: string | null;
    prototyped: boolean;
    status: string;
    valueWhenMissing: any;
    el: HTMLElement;
    private getEffectiveValueWhenMissing;
    getDefinition(): Promise<FormGroupField>;
    render(): any;
}
