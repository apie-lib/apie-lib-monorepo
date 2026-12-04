'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-3a04bf0a.js');

const apieClassDisplayCss = ":host{padding-top:0.25rem;padding-bottom:0.25rem;padding-left:1rem;padding-right:1rem;border-radius:0.125rem;gap:0.75rem;align-items:center;display:flex;background-color:var(--apie-stacktrace-class-display-background)}.php-class-container{display:block;align-items:baseline;flex-wrap:wrap;display:inline-flex}";

const ApieClassDisplay = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.phpClassName = undefined;
    }
    render() {
        const parts = this.phpClassName.split('\\');
        const lastIndex = parts.length - 1;
        return (index.h("div", { class: "php-class-container" }, parts.map((part, index$1) => (index.h("span", { class: "php-class-part", key: index$1 }, part, " ", index$1 !== lastIndex && index.h("span", null, "\u2009\\\u2009"))))));
    }
};
ApieClassDisplay.style = apieClassDisplayCss;

const apieExceptionDisplayCss = ":host{display:block}section{container-type:inline-size;box-shadow:0 0 transparent,0 0 transparent,var(--apie-shadow-colored);background-color:var(--apie-stacktrace-background);border-radius:0.5rem}.stretch-exception-display{align-items:stretch}main{flex-grow:1;min-width:0;z-index:10}.overflow-hidden{overflow:hidden}.exception-message-block{padding-top:2rem;padding-bottom:2rem;padding-left:1.5rem;padding-right:1.5rem;overflow-x:auto}.exception-type{gap:0.5rem;justify-content:space-between;align-items:center;display:flex}.exception-message{line-height:1.375;font-weight:600;font-size:1.25rem;margin-top:1rem;margin-bottom:1rem}.clamped-message{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.php-version{font-size:.875rem;line-height:1.25rem;gap:1rem;justify-content:flex-end;grid-auto-flow:column;display:grid;color:var(--apie-stacktrace-php-version)}.tracking-wider{letter-spacing:.05em}";

const ApieExceptionDisplay = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.message = undefined;
        this.code = undefined;
        this.phpClassName = undefined;
        this.trace = undefined;
        this.phpVersion = undefined;
        this.clamped = true;
    }
    render() {
        return (index.h("div", null, index.h("section", null, index.h("div", { class: "stretch-exception-display" }, index.h("main", null, index.h("div", { class: "overflow-hidden" }, index.h("div", { class: "exception-message-block" }, index.h("header", { class: "exception-type" }, this.phpClassName && index.h("apie-class-display", { phpClassName: this.phpClassName }), this.phpVersion && index.h("div", { class: "php-version" }, index.h("span", null, index.h("span", { class: "tracking-wider" }, "PHP"), "\u00A0", this.phpVersion))), index.h("div", { class: "exception-message", onClick: () => this.clamped = !this.clamped }, index.h("div", { class: this.clamped ? "clamped-message" : "" }, this.message)))))))));
    }
};
ApieExceptionDisplay.style = apieExceptionDisplayCss;

const apieFilterOverviewCss = ".sc-apie-filter-overview-h{display:block;font-family:'Arial', sans-serif;margin:20px}div.sc-apie-filter-overview{margin-bottom:10px}button.sc-apie-filter-overview{padding:5px 10px;cursor:pointer}.filter-tag.sc-apie-filter-overview{display:inline-block;margin-right:10px;padding:5px;background-color:#e0e0e0;border-radius:5px}.filter-tag.sc-apie-filter-overview button.sc-apie-filter-overview{margin-left:5px;cursor:pointer;background-color:#ff5555;color:#fff;border:none;padding:3px 6px;border-radius:3px}.select-container.sc-apie-filter-overview{display:inline-block;margin-right:10px}select.sc-apie-filter-overview,input.sc-apie-filter-overview{padding:5px;margin-right:10px}input[type=\"text\"].sc-apie-filter-overview{width:150px}input[type=\"hidden\"].sc-apie-filter-overview{display:none}";

const ApieFilterOverview = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.filterNames = [];
        this.inputPrefix = 'query';
        this.filters = {};
        this.labels = {};
        this.filterKey = '';
        this.filterValue = '';
        this.showFilterOptions = false;
    }
    handleFilterAdd() {
        if (this.filterKey && this.filterValue) {
            this.filters[this.filterKey] = this.filterValue;
        }
        this.filters = Object.assign({}, this.filters);
        this.showFilterOptions = true;
        this.toggleOptions();
    }
    handleFilterRemove(index) {
        delete this.filters[index];
        this.filters = Object.assign({}, this.filters);
    }
    toggleOptions() {
        var _a;
        this.showFilterOptions = !this.showFilterOptions;
        this.filterKey = (_a = this.availableFilters[0]) !== null && _a !== void 0 ? _a : '';
        if (this.showFilterOptions && this.select) {
            setTimeout(() => {
                this.select.focus();
            }, 100);
        }
    }
    get availableFilters() {
        return this.filterNames.filter((filterName) => !this.filters[filterName]);
    }
    render() {
        return (index.h("div", null, index.h("div", null, [
            this.availableFilters.length > 0 && index.h("button", { type: "button", onClick: () => this.toggleOptions() }, "Add filter"),
            index.h("div", { style: { display: (this.showFilterOptions ? 'block' : 'none') } }, index.h("select", { ref: el => this.select = el, class: "select-container", onInput: (e) => (this.filterKey = e.target.value) }, "[", this.availableFilters.map((filter) => {
                var _a;
                return (index.h("option", { value: filter, key: filter, selected: filter === this.filterKey }, (_a = this.labels[filter]) !== null && _a !== void 0 ? _a : filter));
            }), "]"), index.h("input", { type: "text", value: this.filterValue, onInput: (e) => (this.filterValue = e.target.value) }), index.h("button", { type: "button", disabled: !this.filterKey || !this.filterValue, onClick: () => this.handleFilterAdd() }, "Add"))
        ]), index.h("div", null, Object.entries(this.filters).map(([key, value]) => {
            var _a;
            return (index.h("div", { key: key, class: "filter-tag" }, (_a = this.labels[key]) !== null && _a !== void 0 ? _a : key, " contains \"", value, "\"", index.h("button", { type: "button", onClick: () => this.handleFilterRemove(key) }, "X"), index.h("input", { type: "hidden", name: `${this.inputPrefix}[${key}]`, value: value })));
        }))));
    }
};
ApieFilterOverview.style = apieFilterOverviewCss;

const apieRenderCodeCss = "code{display:block;background-color:var(--apie-stacktrace-code-background-color)}code::before{margin-right:1em;color:var(--apie-stacktrace-code-text-color)}code.highlighted{background-color:var(--apie-stacktrace-code-highlight-color)}";

const ApieRenderCode = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
        return (index.h("div", null, index.h("pre", { class: "code-container" }, this.getLinesToRender().map((line, index$1) => (index.h("code", { class: { 'highlighted': index$1 + this.getFirstLineNumber() === this.highlightLine } }, `${index$1 + this.getFirstLineNumber()}. ${line}`))))));
    }
};
ApieRenderCode.style = apieRenderCodeCss;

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

const ApieStackDisplay = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
            return (index.h(index.Host, null, index.h("slot", null)));
        }
        return (index.h("section", null, index.h("div", { class: "container" }, index.h("div", { class: "stretch-trace-display" }, index.h("aside", null, index.h("div", { class: "stacktrace-list" }, index.h("div", { class: "header" }, "\u00A0"), index.h("div", { class: "list-container" }, index.h("ol", null, this.trace.map((value, index$1) => {
            return ([
                index.h("li", { class: this.selectedIndex === index$1 ? 'stack-item active' : 'stack-item inactive', onClick: () => this.selectedIndex = index$1 }, value.file, ":", value.line, index.h("br", null), value.class, value.type && (value.class ? '::' : ''), value.function),
                (this.selectedIndex === index$1 && this.hasFileContents(value.file)) &&
                    index.h("li", { class: "source-code stack-item" }, index.h("apie-render-code", { linesToDisplay: 8, code: this.getFileContents(value.file), highlightLine: value.line })),
                (this.selectedIndex === index$1 && !this.hasFileContents(value.file)) &&
                    index.h("li", { class: "source-code stack-item missing" }, "No source code available to display.")
            ]);
        })))))))));
    }
};
ApieStackDisplay.style = apieStackDisplayCss;

const apieStacktraceCss = ":host{display:block}apie-exception-display,apie-stack-display{margin:1em}";

const ApieStacktrace = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.exceptions = undefined;
        this.phpVersion = undefined;
    }
    render() {
        if (this.exceptions) {
            return (index.h(index.Host, null, this.exceptions.map((value, index$1) => {
                return ([
                    index.h("apie-exception-display", { key: index$1, message: value.message, phpVersion: index$1 ? null : this.phpVersion, phpClassName: value.class, code: value.code }),
                    value.trace && index.h("apie-stack-display", { trace: value.trace }),
                ]);
            })));
        }
        return (index.h(index.Host, null, index.h("slot", null)));
    }
};
ApieStacktrace.style = apieStacktraceCss;

exports.apie_class_display = ApieClassDisplay;
exports.apie_exception_display = ApieExceptionDisplay;
exports.apie_filter_overview = ApieFilterOverview;
exports.apie_render_code = ApieRenderCode;
exports.apie_stack_display = ApieStackDisplay;
exports.apie_stacktrace = ApieStacktrace;

//# sourceMappingURL=apie-class-display_6.cjs.entry.js.map