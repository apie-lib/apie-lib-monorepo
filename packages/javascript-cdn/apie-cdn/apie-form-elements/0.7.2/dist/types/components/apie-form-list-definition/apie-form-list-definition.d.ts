import { FieldList } from '../../utils/FormDefinition';
export declare class ApieFormListDefinition {
    el: HTMLElement;
    name: string;
    label: string | null;
    definitionId: string;
    prototyped: boolean;
    status: string;
    valueWhenMissing: any;
    instantiated: boolean;
    connectedCallback(): void;
    disconnectedCallback(): void;
    getDefinition(): Promise<FieldList>;
    render(): any;
}
