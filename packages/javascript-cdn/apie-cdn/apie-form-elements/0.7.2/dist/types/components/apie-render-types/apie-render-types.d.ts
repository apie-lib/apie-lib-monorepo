export declare class ApieRenderTypes {
    value: Record<string, any>;
    csrfToken: string | null;
    internalState: Record<string, any>;
    supportsMultipart: boolean;
    private storedMappedFiles;
    private date;
    getHiddenFields(): Array<{
        name: string;
        value: string;
    }>;
    getInternalFields(): Array<{
        name: string;
        value: string;
    }>;
    getSubmitFields(): Array<{
        name: string;
        value: string;
    }>;
    render(): any;
}
