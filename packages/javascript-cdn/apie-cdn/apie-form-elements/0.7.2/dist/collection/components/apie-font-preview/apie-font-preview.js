import { Host, h } from "@stencil/core";
let fontCounter = 0;
export class ApieFontPreview {
    constructor() {
        this.file = null;
        /** Text shown in the editable sample. */
        this.sampleText = 'The quick brown fox jumps over the lazy dog';
        this.errorText = 'Could not load font';
        this.fontFamily = null;
        this.failed = false;
        this.loadedFont = null;
    }
    async onFileChange(newFile) {
        this.unloadFont();
        this.failed = false;
        if (!newFile) {
            return;
        }
        try {
            const buffer = await newFile.arrayBuffer();
            const family = `apie-font-preview-${++fontCounter}`;
            const font = new FontFace(family, buffer);
            await font.load();
            if (this.file !== newFile) {
                return;
            }
            document.fonts.add(font);
            this.loadedFont = font;
            this.fontFamily = family;
        }
        catch (e) {
            if (this.file === newFile) {
                this.failed = true;
            }
        }
    }
    componentWillLoad() {
        return this.onFileChange(this.file);
    }
    disconnectedCallback() {
        this.unloadFont();
    }
    unloadFont() {
        if (this.loadedFont) {
            document.fonts.delete(this.loadedFont);
            this.loadedFont = null;
        }
        this.fontFamily = null;
    }
    render() {
        if (this.failed) {
            return h(Host, null, h("div", { class: "error" }, this.errorText));
        }
        if (!this.fontFamily) {
            return h(Host, null);
        }
        const style = { fontFamily: `"${this.fontFamily}"` };
        return (h(Host, null, h("div", { class: "sample", style: style, contentEditable: true, spellcheck: false, onInput: (e) => this.sampleText = e.target.textContent || '' }, this.sampleText), h("div", { class: "glyphs", style: style }, h("div", null, "ABCDEFGHIJKLMNOPQRSTUVWXYZ"), h("div", null, "abcdefghijklmnopqrstuvwxyz"), h("div", null, "0123456789 !?&@#$%.,;:()")), h("div", { class: "sizes", style: style }, [12, 18, 24, 36, 48].map((size) => h("div", { style: { fontSize: `${size}px` } }, size, "px ", this.sampleText)))));
    }
    static get is() { return "apie-font-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-font-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-font-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "File | null",
                    "resolved": "File",
                    "references": {
                        "File": {
                            "location": "global",
                            "id": "global::File"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "sampleText": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Text shown in the editable sample."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "sample-text",
                "defaultValue": "'The quick brown fox jumps over the lazy dog'"
            },
            "errorText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error-text",
                "defaultValue": "'Could not load font'"
            }
        };
    }
    static get states() {
        return {
            "fontFamily": {},
            "failed": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
