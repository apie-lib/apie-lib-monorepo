export declare class ApieImagePreview {
    file: File | null;
    base64Url: string | null;
    onFileChange(newFile: File | null): void;
    componentWillLoad(): void;
    render(): any;
}
