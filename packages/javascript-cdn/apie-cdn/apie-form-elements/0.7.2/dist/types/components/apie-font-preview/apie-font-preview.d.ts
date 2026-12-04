export declare class ApieFontPreview {
    file: File | null;
    /** Text shown in the editable sample. */
    sampleText: string;
    errorText: string;
    fontFamily: string | null;
    failed: boolean;
    private loadedFont;
    onFileChange(newFile: File | null): Promise<void>;
    componentWillLoad(): Promise<void>;
    disconnectedCallback(): void;
    private unloadFont;
    render(): any;
}
