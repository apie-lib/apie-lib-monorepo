export declare class ApieAudioPreview {
    file: File | null;
    objectUrl: string | null;
    onFileChange(newFile: File | null): void;
    componentWillLoad(): void;
    disconnectedCallback(): void;
    private revokeUrl;
    render(): any;
}
