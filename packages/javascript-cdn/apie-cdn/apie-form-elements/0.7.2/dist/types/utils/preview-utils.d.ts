export declare function getCodeLanguage(file: File | null): string | null;
export interface ArchiveEntry {
    name: string;
    size: number;
    isDirectory: boolean;
}
export declare function isArchiveFile(file: File): boolean;
export declare function listTarEntries(bytes: Uint8Array): ArchiveEntry[];
export declare function listArchiveEntries(bytes: Uint8Array): ArchiveEntry[];
export declare function splitHighlightedLines(html: string): string[];
