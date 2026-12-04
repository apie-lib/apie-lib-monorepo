export declare class ApieFilterOverview {
    filterNames: string[];
    inputPrefix: string;
    filters: Record<string, string>;
    labels: Record<string, string>;
    filterKey: string;
    filterValue: string;
    showFilterOptions: boolean;
    private select?;
    handleFilterAdd(): void;
    handleFilterRemove(index: string): void;
    toggleOptions(): void;
    get availableFilters(): string[];
    render(): any;
}
