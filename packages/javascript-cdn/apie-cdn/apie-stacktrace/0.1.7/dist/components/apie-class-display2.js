import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const apieClassDisplayCss = ":host{padding-top:0.25rem;padding-bottom:0.25rem;padding-left:1rem;padding-right:1rem;border-radius:0.125rem;gap:0.75rem;align-items:center;display:flex;background-color:var(--apie-stacktrace-class-display-background)}.php-class-container{display:block;align-items:baseline;flex-wrap:wrap;display:inline-flex}";

const ApieClassDisplay = /*@__PURE__*/ proxyCustomElement(class ApieClassDisplay extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.phpClassName = undefined;
    }
    render() {
        const parts = this.phpClassName.split('\\');
        const lastIndex = parts.length - 1;
        return (h("div", { class: "php-class-container" }, parts.map((part, index) => (h("span", { class: "php-class-part", key: index }, part, " ", index !== lastIndex && h("span", null, "\u2009\\\u2009"))))));
    }
    static get style() { return apieClassDisplayCss; }
}, [1, "apie-class-display", {
        "phpClassName": [1, "php-class-name"]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-class-display"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-class-display":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieClassDisplay);
            }
            break;
    } });
}

export { ApieClassDisplay as A, defineCustomElement as d };

//# sourceMappingURL=apie-class-display2.js.map