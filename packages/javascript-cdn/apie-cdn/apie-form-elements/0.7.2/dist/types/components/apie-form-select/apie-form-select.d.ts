import { EventEmitter, VNode } from '../../stencil-public-runtime';
import { ChangeEvent } from '../../utils/utils';
import { RenderInfo, Option } from '../../utils/RenderInfo';
import { NestedRecord } from '../../components';
export declare class ApieFormSelect {
    subElements: VNode[];
    name: string;
    label: string | null;
    value: Record<string, any>;
    internalState: Record<string, any>;
    options: Array<Option>;
    renderInfo: RenderInfo;
    serverValidationError: NestedRecord<string>;
    touched: boolean;
    triggerChange: EventEmitter<ChangeEvent>;
    triggerInternalState: EventEmitter<ChangeEvent>;
    private renderSelect;
    componentWillLoad(): void;
    private sanitizeInternalState;
    render(): any;
}
