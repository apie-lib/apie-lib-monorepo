import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { d as defineCustomElement$1 } from './apie-render-code2.js';

function getFileContents(fileName) {
    for (const templateElm of document.querySelectorAll('template')) {
        if (templateElm.getAttribute('type') === 'apie/stacktrace-source' && templateElm.id === fileName) {
            const divElement = document.createElement('div');
            divElement.appendChild(templateElm.cloneNode(true));
            var el = document.createElement('div');
            return String(templateElm.innerHTML).replace(/\&[#0-9a-z]+;/gi, function (enc) {
                el.innerHTML = enc;
                return el.innerText;
            });
        }
    }
    return null;
}

const apieStackDisplayCss = ":host{display:block}.container{container-type:inline-size;box-shadow:0 0 transparent,0 0 transparent,var(--apie-shadow-colored);background-color:var(--apie-stacktrace-background);border-radius:0.5rem}.stretch-trace-display{overflow:hidden;align-items:stretch;grid-template-columns:repeat(1,minmax(0,1fr));display:grid}aside{border-right-width:1px;flex-direction:column;display:flex;z-index:30;position:relative;border-color:var(--apie-stacktrace-border-color)}.stacktrace-list{border-top-left-radius:0.5rem;border-top-right-radius:0.5rem;overflow:hidden;flex-direction:column;max-height:50vh;display:flex;top:0;bottom:0;right:0;left:0;background-color:var(--apie-stacktrace-background)}.header{padding-left:1.5rem;padding-right:1.5rem;border-bottom-width:1px;justify-content:flex-start;align-items:center;flex:none;height:4rem;display:flex;border-color:var(--apie-stacktrace-border-color);background-color:var(--apie-stacktrace-background)}.list-container{padding-bottom:1.5em;flex-grow:1;overflow:auto;-webkit-mask-image:linear-gradient(180deg,#000 calc(100% - 4rem),transparent)}ol{font-size:.875rem;line-height:1.25rem;padding-bottom:4rem;list-style:none;margin:0;padding:0}li.stack-item{list-style:none;padding-top:1rem;padding-bottom:1rem;padding-left:1.5rem;padding-right:1.5rem;box-sizing:border-box;border-bottom:1px solid var(--apie-stacktrace-border-color)}li.stack-item.inactive{cursor:pointer}li.stack-item.inactive:hover{background-color:var(--apie-stacktrace-trace-hover-color)}li.stack-item.active{color:var(--apie-stacktrace-trace-active-text-color);background-color:var(--apie-stacktrace-trace-active-background-color)}.missing{font-style:italic;font-weight:bolder}li.source-code{font-size:.875rem;line-height:1.25rem;overflow-y:hidden;overflow-x:auto;align-items:stretch;flex-grow:1;display:flex;font-weight:bold;-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 3rem),transparent calc(100% - 1rem))}";

const ApieStackDisplay = /*@__PURE__*/ proxyCustomElement(class ApieStackDisplay extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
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
    static get style() { return apieStackDisplayCss; }
}, [1, "apie-stack-display", {
        "trace": [16],
        "selectedIndex": [32]
    }]);
function defineCustomElement() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-stack-display", "apie-render-code"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-stack-display":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieStackDisplay);
            }
            break;
        case "apie-render-code":
            if (!customElements.get(tagName)) {
                defineCustomElement$1();
            }
            break;
    } });
}

export { ApieStackDisplay as A, defineCustomElement as d };

//# sourceMappingURL=apie-stack-display2.js.map