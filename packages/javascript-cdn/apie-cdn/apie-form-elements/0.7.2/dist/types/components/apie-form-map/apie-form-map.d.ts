import { EventEmitter, VNode } from '../../stencil-public-runtime';
import { ChangeEvent } from '../../utils/utils';
import { RenderInfo } from '../../utils/RenderInfo';
export declare class ApieFormMap {
    subElements: VNode[];
    name: string;
    label: string | null;
    value: Record<string, any>;
    types: string;
    renderInfo: RenderInfo;
    enteredKey: string;
    touched: boolean;
    triggerChange: EventEmitter<ChangeEvent>;
    onAddItemMap(): void;
    canNotAdd(): boolean;
    private removeFromList;
    render(): any;
}
