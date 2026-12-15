import type { WrappedError } from '../../utils/utils';
import '../apie-exception-display/apie-exception-display';
export declare class ApieStacktrace {
    exceptions: Array<WrappedError>;
    phpVersion: string;
    render(): any;
}
