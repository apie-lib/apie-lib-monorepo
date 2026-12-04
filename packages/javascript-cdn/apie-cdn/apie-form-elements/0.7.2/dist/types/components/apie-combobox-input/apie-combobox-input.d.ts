import { EventEmitter, VNode } from '../../stencil-public-runtime';
import { ComboboxResult } from '../../utils/FormDefinition';
import { RenderInfo } from '../../utils/RenderInfo';
export declare class ApieComboboxInput {
    name: string;
    label: string | null;
    disabled: boolean;
    removeDisabled: boolean;
    value: string;
    selectedValues: Array<string>;
    options: Array<ComboboxResult>;
    touched: boolean;
    optionRender: (options: Array<ComboboxResult>, optionClicked: (result: ComboboxResult) => void) => VNode | VNode[];
    autocompleteUrl: string | null;
    renderInfo: RenderInfo;
    valueChanged: EventEmitter<string>;
    selectedValueChanged: EventEmitter<string[]>;
    fieldTouched: EventEmitter<boolean>;
    optionClicked: EventEmitter<ComboboxResult>;
    pending: Promise<Array<ComboboxResult>> | null;
    pendingValue: string | null;
    displayValues: Record<string, string>;
    refetch(): Promise<Array<ComboboxResult>>;
    fetch(value: string): Promise<Array<ComboboxResult>>;
    onValueUpdate(): void;
    private makeList;
    render(): any;
}
