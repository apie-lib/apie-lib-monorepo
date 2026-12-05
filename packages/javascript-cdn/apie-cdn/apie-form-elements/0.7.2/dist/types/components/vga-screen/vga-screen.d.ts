export declare class VgaScreen {
    el: HTMLElement;
    /** Re-render the light DOM content into the screen automatically when it changes. */
    autoRender: boolean;
    private canvas?;
    private ctx?;
    private observer?;
    private renderToken;
    /** 320x200 indexed framebuffer, one palette index per pixel. */
    readonly framebuffer: Uint8Array<ArrayBuffer>;
    /** 256 RGB entries (768 bytes). */
    palette: Uint8Array<ArrayBufferLike>;
    onAutoRenderChange(): void;
    componentDidLoad(): void;
    disconnectedCallback(): void;
    private setupObserver;
    /** Replaces the palette (768 values, 0-255 each) */
    setPalette(rgb: ArrayLike<number>): Promise<void>;
    setPaletteColor(index: number, r: number, g: number, b: number): Promise<void>;
    clear(colorIndex?: number): Promise<void>;
    setPixel(x: number, y: number, colorIndex: number): Promise<void>;
    fillRect(x: number, y: number, w: number, h: number, colorIndex: number): Promise<void>;
    /** Replaces the whole framebuffer (64000 palette indexes). */
    setFramebuffer(data: ArrayLike<number>): Promise<void>;
    /** Renders the light DOM children (inline styled HTML) in a 320x200 box and quantizes it to the palette. */
    renderContent(): Promise<void>;
    private contentFragment;
    private quantize;
    /** Converts framebuffer + palette to the visible canvas. */
    private flip;
    render(): any;
}
