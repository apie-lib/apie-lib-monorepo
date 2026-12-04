import { RenderInfo } from '../../utils/RenderInfo';
export declare class ApieTestInput {
    renderInfo: RenderInfo;
    value: any;
    initialValue: any;
    type: any;
    disabled: boolean;
    hasClientValidationError: boolean;
    clientValidationError: boolean;
    hasServersideError: boolean;
    allowsNull: boolean;
    emptyStringAllowed: boolean;
    required: boolean;
    optional: boolean;
    touched: boolean;
    withWrapper: boolean;
    private renderField;
    private renderTestField;
    private renderTypesField;
    private renderCheckbox;
    render(): any;
}
