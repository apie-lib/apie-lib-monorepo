import type { WrappedError, WrappedErrorTraceList } from '../../utils/utils';
export declare class ApieExceptionDisplay implements WrappedError {
    message?: string;
    code?: number;
    phpClassName?: string;
    trace?: WrappedErrorTraceList;
    phpVersion?: string;
    clamped: boolean;
    render(): any;
}
