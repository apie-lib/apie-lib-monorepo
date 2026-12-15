import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const apieRenderCodeCss = "code{display:block;background-color:var(--apie-stacktrace-code-background-color)}code::before{margin-right:1em;color:var(--apie-stacktrace-code-text-color)}code.highlighted{background-color:var(--apie-stacktrace-code-highlight-color)}";

const ApieRenderCode = /*@__PURE__*/ proxyCustomElement(class ApieRenderCode extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.code = undefined;
        this.highlightLine = undefined;
        this.linesToDisplay = 12;
        this.lines = undefined;
    }
    componentWillLoad() {
        this.lines = this.code.split('\n');
    }
    getFirstLineNumber() {
        if (!this.highlightLine) {
            return 1;
        }
        return Math.max(1, Math.min(this.highlightLine - Math.ceil(this.linesToDisplay / 2) + 1, this.lines.length - this.linesToDisplay));
    }
    getLinesToRender() {
        const firstLine = this.getFirstLineNumber();
        return this.lines.slice(firstLine - 1, firstLine - 1 + this.linesToDisplay);
    }
    render() {
        return (h("div", null, h("pre", { class: "code-container" }, this.getLinesToRender().map((line, index) => (h("code", { class: { 'highlighted': index + this.getFirstLineNumber() === this.highlightLine } }, `${index + this.getFirstLineNumber()}. ${line}`))))));
    }
    static get style() { return apieRenderCodeCss; }
}, [1, "apie-render-code", {
        "code": [1],
        "highlightLine": [2, "highlight-line"],
        "linesToDisplay": [2, "lines-to-display"],
        "lines": [32]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-render-code"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-render-code":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieRenderCode);
            }
            break;
    } });
}

export { ApieRenderCode as A, defineCustomElement as d };

//# sourceMappingURL=apie-render-code2.js.map