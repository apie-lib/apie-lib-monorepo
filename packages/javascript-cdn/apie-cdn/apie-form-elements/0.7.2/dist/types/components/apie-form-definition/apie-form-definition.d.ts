import { FormDefinition } from '../../utils/FormDefinition';
export declare class ApieFormDefinition {
    el: HTMLElement;
    prototyped: boolean;
    status: string;
    getDefinition(): Promise<FormDefinition>;
    render(): any;
}
