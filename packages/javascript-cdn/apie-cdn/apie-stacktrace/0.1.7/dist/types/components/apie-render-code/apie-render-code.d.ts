export declare class ApieRenderCode {
    code: string;
    highlightLine: number;
    linesToDisplay: number;
    lines: string[];
    componentWillLoad(): void;
    getFirstLineNumber(): number;
    getLinesToRender(): string[];
    render(): any;
}
