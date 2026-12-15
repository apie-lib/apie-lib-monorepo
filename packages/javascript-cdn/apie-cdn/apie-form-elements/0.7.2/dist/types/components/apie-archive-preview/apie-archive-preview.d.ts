export declare class ApieArchivePreview {
    file: File | null;
    errorText: string;
    private entries;
    private failed;
    onFileChange(newFile: File | null): void;
    componentWillLoad(): void;
    render(): any;
}
