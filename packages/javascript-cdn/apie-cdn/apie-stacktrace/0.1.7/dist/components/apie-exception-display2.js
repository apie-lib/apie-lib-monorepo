import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';
import { d as defineCustomElement$1 } from './apie-class-display2.js';

const apieExceptionDisplayCss = ":host{display:block}section{container-type:inline-size;box-shadow:0 0 transparent,0 0 transparent,var(--apie-shadow-colored);background-color:var(--apie-stacktrace-background);border-radius:0.5rem}.stretch-exception-display{align-items:stretch}main{flex-grow:1;min-width:0;z-index:10}.overflow-hidden{overflow:hidden}.exception-message-block{padding-top:2rem;padding-bottom:2rem;padding-left:1.5rem;padding-right:1.5rem;overflow-x:auto}.exception-type{gap:0.5rem;justify-content:space-between;align-items:center;display:flex}.exception-message{line-height:1.375;font-weight:600;font-size:1.25rem;margin-top:1rem;margin-bottom:1rem}.clamped-message{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.php-version{font-size:.875rem;line-height:1.25rem;gap:1rem;justify-content:flex-end;grid-auto-flow:column;display:grid;color:var(--apie-stacktrace-php-version)}.tracking-wider{letter-spacing:.05em}";

const ApieExceptionDisplay = /*@__PURE__*/ proxyCustomElement(class ApieExceptionDisplay extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.message = undefined;
        this.code = undefined;
        this.phpClassName = undefined;
        this.trace = undefined;
        this.phpVersion = undefined;
        this.clamped = true;
    }
    render() {
        return (h("div", null, h("section", null, h("div", { class: "stretch-exception-display" }, h("main", null, h("div", { class: "overflow-hidden" }, h("div", { class: "exception-message-block" }, h("header", { class: "exception-type" }, this.phpClassName && h("apie-class-display", { phpClassName: this.phpClassName }), this.phpVersion && h("div", { class: "php-version" }, h("span", null, h("span", { class: "tracking-wider" }, "PHP"), "\u00A0", this.phpVersion))), h("div", { class: "exception-message", onClick: () => this.clamped = !this.clamped }, h("div", { class: this.clamped ? "clamped-message" : "" }, this.message)))))))));
    }
    static get style() { return apieExceptionDisplayCss; }
}, [1, "apie-exception-display", {
        "message": [1537],
        "code": [1538],
        "phpClassName": [1537, "php-class-name"],
        "trace": [1040],
        "phpVersion": [1537, "php-version"],
        "clamped": [32]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-exception-display", "apie-class-display"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-exception-display":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieExceptionDisplay);
            }
            break;
        case "apie-class-display":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}

export { ApieExceptionDisplay as A, defineCustomElement as d };

//# sourceMappingURL=apie-exception-display2.js.map