import { type WrappedErrorTrace } from '../../utils/utils';
export declare class ApieStackDisplay {
    trace: Array<WrappedErrorTrace>;
    selectedIndex: number;
    hasFileContents(fileName: string | null | undefined): boolean;
    getFileContents(fileName: string | null | undefined): string;
    render(): any;
}
