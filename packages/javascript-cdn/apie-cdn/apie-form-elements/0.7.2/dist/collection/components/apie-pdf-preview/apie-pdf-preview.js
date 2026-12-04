import { Host, h } from "@stencil/core";
import * as pdfjsLib from "pdfjs-dist";
// @ts-ignore pdfjs-dist 4 ships the worker as an untyped ESM module
import * as pdfWorker from "pdfjs-dist/build/pdf.worker.mjs";
// pdfjs falls back to this in-page "fake worker" when it is set on globalThis
globalThis.pdfjsWorker = pdfWorker;
export class ApiePdfPreview {
    constructor() {
        this.file = null;
    }
    onFileChange(newFile) {
        if (newFile === null) {
            // TODO clear canvas
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            var pdfData = new Uint8Array(reader.result);
            // Using DocumentInitParameters object to load binary data.
            var loadingTask = pdfjsLib.getDocument({ data: pdfData });
            loadingTask.promise.then((pdf) => {
                console.log('PDF loaded');
                // Fetch the first page
                var pageNumber = 1;
                pdf.getPage(pageNumber).then((page) => {
                    console.log('Page loaded');
                    var scale = 1.5;
                    var viewport = page.getViewport({ scale: scale });
                    // Prepare canvas using PDF page dimensions
                    var canvas = this.el.querySelector('canvas');
                    var context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    // Render PDF page into canvas context
                    var renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };
                    var renderTask = page.render(renderContext);
                    renderTask.promise.then(function () {
                        console.log('Page rendered');
                    });
                });
            }, function (reason) {
                // PDF loading error
                console.error(reason);
            });
        };
        reader.readAsArrayBuffer(newFile);
    }
    componentWillLoad() {
        this.onFileChange(this.file);
    }
    render() {
        if (!this.file) {
            return h(Host, null);
        }
        return (h(Host, null, h("canvas", null), h("slot", null)));
    }
    static get is() { return "apie-pdf-preview"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-pdf-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-pdf-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "File|null",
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
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
