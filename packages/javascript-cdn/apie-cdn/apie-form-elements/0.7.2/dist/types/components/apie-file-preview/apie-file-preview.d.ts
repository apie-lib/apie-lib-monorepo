import { EventEmitter } from '../../stencil-public-runtime';
export declare class ApieFilePreview {
    file: File | null;
    /** Shows an upload button and allows dropping a file on the block to replace the file. */
    uploadable: boolean;
    uploadText: string;
    dropText: string;
    replaceText: string;
    removeText: string;
    /** Emitted when the user picks or drops a file, or removes it (null). */
    fileChange: EventEmitter<File | null>;
    dragging: boolean;
    /** Optional URL of a file to download and preview. Ignored while a file is set. */
    link: string | null;
    loadingText: string;
    loadErrorText: string;
    loading: boolean;
    loadFailed: boolean;
    noFileText: string;
    previewText: string;
    hidePreviewText: string;
    openPreview: boolean;
    base64Url: string | null;
    renderPreview: Function | null;
    icon: string;
    componentWillLoad(): Promise<void>;
    onLinkChange(): Promise<void>;
    private loadRequest;
    private loadLink;
    onFileChange(newFile: File | null): void;
    private renderWebImage;
    private fileInput?;
    private selectFile;
    private removeFile;
    private onDragOver;
    private onDragLeave;
    private onDrop;
    render(): any;
}
