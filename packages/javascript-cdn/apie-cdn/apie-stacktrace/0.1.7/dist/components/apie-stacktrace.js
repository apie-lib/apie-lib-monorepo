import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { d as defineCustomElement$4 } from './apie-exception-display2.js';
import { d as defineCustomElement$5 } from './apie-class-display2.js';
import { d as defineCustomElement$3 } from './apie-render-code2.js';
import { d as defineCustomElement$2 } from './apie-stack-display2.js';

const apieStacktraceCss = ":host{display:block}apie-exception-display,apie-stack-display{margin:1em}";

const ApieStacktrace$1 = /*@__PURE__*/ proxyCustomElement(class ApieStacktrace extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.exceptions = undefined;
        this.phpVersion = undefined;
    }
    render() {
        if (this.exceptions) {
            return (h(Host, null, this.exceptions.map((value, index) => {
                return ([
                    h("apie-exception-display", { key: index, message: value.message, phpVersion: index ? null : this.phpVersion, phpClassName: value.class, code: value.code }),
                    value.trace && h("apie-stack-display", { trace: value.trace }),
                ]);
            })));
        }
        return (h(Host, null, h("slot", null)));
    }
    static get style() { return apieStacktraceCss; }
}, [1, "apie-stacktrace", {
        "exceptions": [1040],
        "phpVersion": [1537, "php-version"]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-stacktrace", "apie-class-display", "apie-exception-display", "apie-render-code", "apie-stack-display"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-stacktrace":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieStacktrace$1);
            }
            break;
        case "apie-class-display":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "apie-exception-display":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "apie-render-code":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "apie-stack-display":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
    } });
}

const ApieStacktrace = ApieStacktrace$1;
const defineCustomElement = defineCustomElement$1;

export { ApieStacktrace, defineCustomElement };

//# sourceMappingURL=apie-stacktrace.js.map