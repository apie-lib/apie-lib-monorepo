import { Constraint } from '../../utils/FormDefinition';
export declare class ApieConstraintCheckDefinition {
    value: string;
    message: string;
    inverseCheck: boolean;
    exactMatch: string | number | null | undefined;
    pattern: string;
    minLength: number;
    maxLength: number;
    status: string;
    private get constraint();
    getDefinition(): Promise<Constraint>;
    render(): any;
}
