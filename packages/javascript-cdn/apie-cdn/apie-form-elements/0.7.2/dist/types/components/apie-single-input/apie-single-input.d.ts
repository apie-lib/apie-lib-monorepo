import { EventEmitter } from '../../stencil-public-runtime';
import { type ChangeEvent } from '../../utils/utils';
import { RenderInfo } from '../../utils/RenderInfo';
import { SingleFieldSettings } from '../../components';
import { NestedRecord, ValidationResult } from '../../utils/FormDefinition';
export declare class ApieSingleInput {
    name: string;
    label: string | null;
    value: string | null;
    types: string;
    renderInfo: RenderInfo;
    additionalSettings?: SingleFieldSettings;
    serverValidationError: NestedRecord<string>;
    internalState: any;
    allowsNull: boolean;
    emptyStringAllowed: boolean;
    required: boolean;
    optional: boolean;
    isTouched: boolean;
    internalStateChanged: EventEmitter<any>;
    touched: EventEmitter<ChangeEvent>;
    validationResult: ValidationResult;
    private sanitizeInput;
    triggerChange: EventEmitter<ChangeEvent>;
    valueRemoved: EventEmitter<ChangeEvent>;
    private renderInput;
    render(): any;
}
