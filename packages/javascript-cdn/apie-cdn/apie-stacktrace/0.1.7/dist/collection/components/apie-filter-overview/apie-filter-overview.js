import { h } from "@stencil/core";
export class ApieFilterOverview {
    constructor() {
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
    static get is() { return "apie-filter-overview"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-filter-overview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-filter-overview.css"]
        };
    }
    static get properties() {
        return {
            "filterNames": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "[]"
            },
            "inputPrefix": {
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
                    "text": ""
                },
                "attribute": "input-prefix",
                "reflect": true,
                "defaultValue": "'query'"
            },
            "filters": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "Record<string, string>",
                    "resolved": "{ [x: string]: string; }",
                    "references": {
                        "Record": {
                            "location": "global",
                            "id": "global::Record"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "{}"
            },
            "labels": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "Record<string, string>",
                    "resolved": "{ [x: string]: string; }",
                    "references": {
                        "Record": {
                            "location": "global",
                            "id": "global::Record"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "defaultValue": "{}"
            }
        };
    }
    static get states() {
        return {
            "filterKey": {},
            "filterValue": {},
            "showFilterOptions": {}
        };
    }
}
//# sourceMappingURL=apie-filter-overview.js.map
