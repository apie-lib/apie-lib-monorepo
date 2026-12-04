export declare class Apie3dsPreview {
    private container;
    private stopRendering;
    file: File | null;
    errorText: string;
    private failed;
    onFileChange(newFile: File | null): void;
    componentDidLoad(): void;
    disconnectedCallback(): void;
    private dispose;
    private show;
    render(): any;
}
