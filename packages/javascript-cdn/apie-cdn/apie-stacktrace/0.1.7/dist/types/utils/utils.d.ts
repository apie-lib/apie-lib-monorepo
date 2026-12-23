export interface WrappedErrorTrace {
    file?: string;
    line?: number;
    function?: string;
    class?: string;
    type?: string;
    args?: Array<any>;
}
export type WrappedErrorTraceList = Array<WrappedErrorTrace>;
export interface WrappedError {
    message?: string;
    code?: number;
    class?: string;
    trace?: WrappedErrorTraceList;
}
export declare function getFileContents(fileName: string): string | null;
