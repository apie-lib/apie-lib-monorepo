import { Host, h } from "@stencil/core";
import { VGA_WIDTH, VGA_HEIGHT, createDefaultPalette } from "./vga-palette";
export class VgaScreen {
    constructor() {
        /** Re-render the light DOM content into the screen automatically when it changes. */
        this.autoRender = true;
        this.renderToken = 0;
        /** 320x200 indexed framebuffer, one palette index per pixel. */
        this.framebuffer = new Uint8Array(VGA_WIDTH * VGA_HEIGHT);
        /** 256 RGB entries (768 bytes). */
        this.palette = createDefaultPalette();
    }
    onAutoRenderChange() {
        this.setupObserver();
        if (this.autoRender)
            this.renderContent();
    }
    componentDidLoad() {
        var _a;
        this.ctx = (_a = this.canvas) === null || _a === void 0 ? void 0 : _a.getContext('2d');
        this.setupObserver();
        this.flip();
        if (this.autoRender)
            this.renderContent();
    }
    disconnectedCallback() {
        var _a;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.observer = undefined;
    }
    setupObserver() {
        var _a;
        (_a = this.observer) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.observer = undefined;
        if (!this.autoRender || typeof MutationObserver === 'undefined')
            return;
        this.observer = new MutationObserver(() => this.renderContent());
        this.observer.observe(this.el, { subtree: true, childList: true, characterData: true, attributes: true });
    }
    /** Replaces the palette (768 values, 0-255 each) */
    async setPalette(rgb) {
        this.palette = Uint8Array.from(rgb).slice(0, 768);
        this.flip();
    }
    async setPaletteColor(index, r, g, b) {
        this.palette.set([r, g, b], (index & 255) * 3);
        this.flip();
    }
    async clear(colorIndex = 0) {
        this.framebuffer.fill(colorIndex & 255);
        this.flip();
    }
    async setPixel(x, y, colorIndex) {
        if (x < 0 || y < 0 || x >= VGA_WIDTH || y >= VGA_HEIGHT)
            return;
        this.framebuffer[(y | 0) * VGA_WIDTH + (x | 0)] = colorIndex & 255;
        this.flip();
    }
    async fillRect(x, y, w, h, colorIndex) {
        for (let yy = Math.max(0, y); yy < Math.min(VGA_HEIGHT, y + h); yy++) {
            for (let xx = Math.max(0, x); xx < Math.min(VGA_WIDTH, x + w); xx++) {
                this.framebuffer[yy * VGA_WIDTH + xx] = colorIndex & 255;
            }
        }
        this.flip();
    }
    /** Replaces the whole framebuffer (64000 palette indexes). */
    async setFramebuffer(data) {
        this.framebuffer.set(Array.prototype.slice.call(data, 0, VGA_WIDTH * VGA_HEIGHT));
        this.flip();
    }
    /** Renders the light DOM children (inline styled HTML) in a 320x200 box and quantizes it to the palette. */
    async renderContent() {
        const token = ++this.renderToken;
        const html = new XMLSerializer().serializeToString(this.contentFragment());
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${VGA_WIDTH}" height="${VGA_HEIGHT}">` +
            `<foreignObject width="100%" height="100%">` +
            `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${VGA_WIDTH}px;height:${VGA_HEIGHT}px;overflow:hidden;` +
            `box-sizing:border-box;margin:0;background:#000;color:#fff;font:8px monospace;-webkit-font-smoothing:none">${html}</div>` +
            `</foreignObject></svg>`;
        const image = new Image();
        try {
            await new Promise((resolve, reject) => {
                image.onload = () => resolve();
                image.onerror = () => reject(new Error('Could not render content'));
                image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
            });
        }
        catch (_a) {
            return;
        }
        if (token !== this.renderToken)
            return;
        const off = document.createElement('canvas');
        off.width = VGA_WIDTH;
        off.height = VGA_HEIGHT;
        const octx = off.getContext('2d', { willReadFrequently: true });
        if (!octx)
            return;
        octx.imageSmoothingEnabled = false;
        octx.drawImage(image, 0, 0);
        this.quantize(octx.getImageData(0, 0, VGA_WIDTH, VGA_HEIGHT).data);
        this.flip();
    }
    contentFragment() {
        const wrapper = document.createElement('div');
        this.el.childNodes.forEach(node => wrapper.appendChild(node.cloneNode(true)));
        return wrapper;
    }
    quantize(rgba) {
        const cache = new Map();
        const p = this.palette;
        for (let i = 0; i < VGA_WIDTH * VGA_HEIGHT; i++) {
            const r = rgba[i * 4], g = rgba[i * 4 + 1], b = rgba[i * 4 + 2];
            const key = (r << 16) | (g << 8) | b;
            let best = cache.get(key);
            if (best === undefined) {
                let bestDist = Infinity;
                best = 0;
                for (let c = 0; c < 256; c++) {
                    const dr = r - p[c * 3], dg = g - p[c * 3 + 1], db = b - p[c * 3 + 2];
                    const d = dr * dr + dg * dg + db * db;
                    if (d < bestDist) {
                        bestDist = d;
                        best = c;
                        if (d === 0)
                            break;
                    }
                }
                cache.set(key, best);
            }
            this.framebuffer[i] = best;
        }
    }
    /** Converts framebuffer + palette to the visible canvas. */
    flip() {
        if (!this.ctx || typeof ImageData === 'undefined')
            return;
        const image = this.ctx.createImageData(VGA_WIDTH, VGA_HEIGHT);
        for (let i = 0; i < this.framebuffer.length; i++) {
            const c = this.framebuffer[i] * 3;
            image.data[i * 4] = this.palette[c];
            image.data[i * 4 + 1] = this.palette[c + 1];
            image.data[i * 4 + 2] = this.palette[c + 2];
            image.data[i * 4 + 3] = 255;
        }
        this.ctx.putImageData(image, 0, 0);
    }
    render() {
        return (h(Host, { key: 'f7a5719b25cc2f2269d60eb1bff272ea7a8c170e' }, h("canvas", { key: '5440cb134536700d15d7517df76eaa4074052c18', ref: el => (this.canvas = el), width: VGA_WIDTH, height: VGA_HEIGHT }), h("slot", { key: '2d092ed130358ca162d9a716d3f099052bb4f7fd' })));
    }
    static get is() { return "vga-screen"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["vga-screen.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["vga-screen.css"]
        };
    }
    static get properties() {
        return {
            "autoRender": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Re-render the light DOM content into the screen automatically when it changes."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "auto-render",
                "defaultValue": "true"
            }
        };
    }
    static get methods() {
        return {
            "setPalette": {
                "complexType": {
                    "signature": "(rgb: ArrayLike<number>) => Promise<void>",
                    "parameters": [{
                            "name": "rgb",
                            "type": "ArrayLike<number>",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "ArrayLike": {
                            "location": "global",
                            "id": "global::ArrayLike"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Replaces the palette (768 values, 0-255 each)",
                    "tags": []
                }
            },
            "setPaletteColor": {
                "complexType": {
                    "signature": "(index: number, r: number, g: number, b: number) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "r",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "g",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "b",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            },
            "clear": {
                "complexType": {
                    "signature": "(colorIndex?: number) => Promise<void>",
                    "parameters": [{
                            "name": "colorIndex",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            },
            "setPixel": {
                "complexType": {
                    "signature": "(x: number, y: number, colorIndex: number) => Promise<void>",
                    "parameters": [{
                            "name": "x",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "y",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "colorIndex",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            },
            "fillRect": {
                "complexType": {
                    "signature": "(x: number, y: number, w: number, h: number, colorIndex: number) => Promise<void>",
                    "parameters": [{
                            "name": "x",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "y",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "w",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "h",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "colorIndex",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "",
                    "tags": []
                }
            },
            "setFramebuffer": {
                "complexType": {
                    "signature": "(data: ArrayLike<number>) => Promise<void>",
                    "parameters": [{
                            "name": "data",
                            "type": "ArrayLike<number>",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "ArrayLike": {
                            "location": "global",
                            "id": "global::ArrayLike"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Replaces the whole framebuffer (64000 palette indexes).",
                    "tags": []
                }
            },
            "renderContent": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Renders the light DOM children (inline styled HTML) in a 320x200 box and quantizes it to the palette.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "autoRender",
                "methodName": "onAutoRenderChange"
            }];
    }
}
