import { proxyCustomElement, HTMLElement, h } from '@stencil/core/internal/client';

const apieFilterOverviewCss = ".sc-apie-filter-overview-h{display:block;font-family:'Arial', sans-serif;margin:20px}div.sc-apie-filter-overview{margin-bottom:10px}button.sc-apie-filter-overview{padding:5px 10px;cursor:pointer}.filter-tag.sc-apie-filter-overview{display:inline-block;margin-right:10px;padding:5px;background-color:#e0e0e0;border-radius:5px}.filter-tag.sc-apie-filter-overview button.sc-apie-filter-overview{margin-left:5px;cursor:pointer;background-color:#ff5555;color:#fff;border:none;padding:3px 6px;border-radius:3px}.select-container.sc-apie-filter-overview{display:inline-block;margin-right:10px}select.sc-apie-filter-overview,input.sc-apie-filter-overview{padding:5px;margin-right:10px}input[type=\"text\"].sc-apie-filter-overview{width:150px}input[type=\"hidden\"].sc-apie-filter-overview{display:none}";

const ApieFilterOverview$1 = /*@__PURE__*/ proxyCustomElement(class ApieFilterOverview extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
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
        return (h("div", null, h("div", null, [
            this.availableFilters.length > 0 && h("button", { type: "button", onClick: () => this.toggleOptions() }, "Add filter"),
            h("div", { style: { display: (this.showFilterOptions ? 'block' : 'none') } }, h("select", { ref: el => this.select = el, class: "select-container", onInput: (e) => (this.filterKey = e.target.value) }, "[", this.availableFilters.map((filter) => {
                var _a;
                return (h("option", { value: filter, key: filter, selected: filter === this.filterKey }, (_a = this.labels[filter]) !== null && _a !== void 0 ? _a : filter));
            }), "]"), h("input", { type: "text", value: this.filterValue, onInput: (e) => (this.filterValue = e.target.value) }), h("button", { type: "button", disabled: !this.filterKey || !this.filterValue, onClick: () => this.handleFilterAdd() }, "Add"))
        ]), h("div", null, Object.entries(this.filters).map(([key, value]) => {
            var _a;
            return (h("div", { key: key, class: "filter-tag" }, (_a = this.labels[key]) !== null && _a !== void 0 ? _a : key, " contains \"", value, "\"", h("button", { type: "button", onClick: () => this.handleFilterRemove(key) }, "X"), h("input", { type: "hidden", name: `${this.inputPrefix}[${key}]`, value: value })));
        }))));
    }
    static get style() { return apieFilterOverviewCss; }
}, [2, "apie-filter-overview", {
        "filterNames": [1040],
        "inputPrefix": [1537, "input-prefix"],
        "filters": [1040],
        "labels": [1040],
        "filterKey": [32],
        "filterValue": [32],
        "showFilterOptions": [32]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["apie-filter-overview"];
    components.forEach(tagName => { switch (tagName) {
        case "apie-filter-overview":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, ApieFilterOverview$1);
            }
            break;
    } });
}

const ApieFilterOverview = ApieFilterOverview$1;
const defineCustomElement = defineCustomElement$1;

export { ApieFilterOverview, defineCustomElement };

//# sourceMappingURL=apie-filter-overview.js.map