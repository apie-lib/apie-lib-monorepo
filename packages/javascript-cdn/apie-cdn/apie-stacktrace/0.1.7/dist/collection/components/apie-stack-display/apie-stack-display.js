import { Host, h } from "@stencil/core";
import { getFileContents } from "../../utils/utils";
export class ApieStackDisplay {
    constructor() {
        this.trace = undefined;
        this.selectedIndex = 0;
    }
    hasFileContents(fileName) {
        if (!fileName) {
            return false;
        }
        return null !== getFileContents(fileName);
    }
    getFileContents(fileName) {
        if (!fileName) {
            return null;
        }
        return getFileContents(fileName) || null;
    }
    render() {
        if (!this.trace) {
            return (h(Host, null, h("slot", null)));
        }
        return (h("section", null, h("div", { class: "container" }, h("div", { class: "stretch-trace-display" }, h("aside", null, h("div", { class: "stacktrace-list" }, h("div", { class: "header" }, "\u00A0"), h("div", { class: "list-container" }, h("ol", null, this.trace.map((value, index) => {
            return ([
                h("li", { class: this.selectedIndex === index ? 'stack-item active' : 'stack-item inactive', onClick: () => this.selectedIndex = index }, value.file, ":", value.line, h("br", null), value.class, value.type && (value.class ? '::' : ''), value.function),
                (this.selectedIndex === index && this.hasFileContents(value.file)) &&
                    h("li", { class: "source-code stack-item" }, h("apie-render-code", { linesToDisplay: 8, code: this.getFileContents(value.file), highlightLine: value.line })),
                (this.selectedIndex === index && !this.hasFileContents(value.file)) &&
                    h("li", { class: "source-code stack-item missing" }, "No source code available to display.")
            ]);
        })))))))));
    }
    static get is() { return "apie-stack-display"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-stack-display.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-stack-display.css"]
        };
    }
    static get properties() {
        return {
            "trace": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Array<WrappedErrorTrace>",
                    "resolved": "WrappedErrorTrace[]",
                    "references": {
                        "Array": {
                            "location": "global",
                            "id": "global::Array"
                        },
                        "WrappedErrorTrace": {
                            "location": "import",
                            "path": "../../utils/utils",
                            "id": "src/utils/utils.ts::WrappedErrorTrace"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                }
            }
        };
    }
    static get states() {
        return {
            "selectedIndex": {}
        };
    }
}
//# sourceMappingURL=apie-stack-display.js.map
