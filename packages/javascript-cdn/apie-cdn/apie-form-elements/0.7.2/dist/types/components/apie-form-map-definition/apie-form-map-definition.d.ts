import { FieldMap } from '../../utils/FormDefinition';
export declare class ApieFormMapDefinition {
    name: string;
    label: string | null;
    definitionId: string;
    el: HTMLElement;
    prototyped: boolean;
    status: string;
    valueWhenMissing: any;
    instantiated: boolean;
    connectedCallback(): void;
    disconnectedCallback(): void;
    getDefinition(): Promise<FieldMap>;
    render(): any;
}
