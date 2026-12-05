'use strict';

var index = require('./index-C12yz2Jc.js');
var FallbackRenderInfo = require('./FallbackRenderInfo-9dOxK-IV.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');

const apieComboboxInputCss = () => `:host{display:block}.pill{display:inline-flex;align-items:center;padding:5px 10px;margin:5px;background-color:#007bff;color:white;border-radius:15px;font-size:14px;position:relative}.pill .close-icon{margin-left:8px;background:none;border:none;color:white;font-size:16px;font-weight:bold;cursor:pointer;line-height:1;padding:0}.pill .close-icon:hover{color:#ff6b6b}.loading-indicator{display:inline-block;padding:5px 10px;margin:5px;background-color:#f0f0f0;color:#888;border-radius:15px;font-size:14px;font-style:italic}`;

function defaultOptionsRender(options, optionClicked) {
    return index.h("div", { style: { display: 'flex', flexDirection: "column" } }, (options || []).map((option) => {
        return index.h("div", { style: { width: "100%" }, onClick: () => optionClicked(option) }, option.displayValue);
    }));
}
function selectedValuesRender(selectedValues, remove) {
    return selectedValues.map((value, index$1) => {
        if (value === null) {
            // Render a loading indicator for null values
            return (index.h("span", { key: index$1, class: "loading-indicator" }, "Loading..."));
        }
        // Render a pill for string values
        return (index.h("div", { key: index$1, class: "pill" }, value, remove && index.h("button", { class: "close-icon", onClick: () => remove(value), "aria-label": `Remove ${value}` }, "\u00D7")));
    });
}
const ApieComboboxInput = class {
    constructor(hostRef) {
        if (new.target === ApieComboboxInput)
            index.registerInstance(this, hostRef);
        this.valueChanged = index.createEvent(this, "valueChanged", 7);
        this.selectedValueChanged = index.createEvent(this, "selectedValueChanged", 7);
        this.fieldTouched = index.createEvent(this, "fieldTouched", 7);
        this.optionClicked = index.createEvent(this, "optionClicked", 7);
        this.label = null;
        this.disabled = false;
        this.removeDisabled = false;
        this.selectedValues = [];
        this.options = [];
        this.optionRender = defaultOptionsRender;
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
        this.pending = null;
        this.pendingValue = null;
        this.displayValues = {};
    }
    refetch() {
        this.pendingValue = this.value;
        return this.pending = this.fetch(this.value);
    }
    fetch(value) {
        return fetch(FormDefinition.toString(this.autocompleteUrl), {
            method: 'POST',
            headers: { 'Accept': 'application/json', "Content-Type": "application/json" },
            body: JSON.stringify({
                input: value
            })
        }).then((response) => {
            return response.json();
        }).then((value) => {
            return value;
        });
    }
    onValueUpdate() {
        if (this.autocompleteUrl && this.value) {
            if (!this.pending || this.value !== this.pendingValue) {
                this.pendingValue = this.value;
                const value = this.value;
                const currentUrl = this.autocompleteUrl;
                this.refetch().then((data) => {
                    if (this.pendingValue !== value || currentUrl !== this.autocompleteUrl) {
                        return;
                    }
                    this.pending = null;
                    this.pendingValue = null;
                    this.options = data;
                });
            }
        }
        else {
            this.pending = null;
            this.pendingValue = null;
        }
    }
    makeList(value) {
        const todo = [];
        const result = value.map((v) => {
            if (Object.hasOwnProperty.call(this.displayValues, v)) {
                return this.displayValues[v];
            }
            todo.push(v);
            return null;
        });
        todo.forEach((unknownDisplay) => {
            this.fetch(unknownDisplay).then((found) => {
                for (let item of found) {
                    if (FormDefinition.toString(item.value) === FormDefinition.toString(unknownDisplay)) {
                        this.displayValues[unknownDisplay] = item.displayValue;
                        this.displayValues = Object.assign({}, this.displayValues);
                        return;
                    }
                }
                this.displayValues[unknownDisplay] = unknownDisplay;
                this.displayValues = Object.assign({}, this.displayValues);
            });
        });
        return result;
    }
    render() {
        var _a;
        const clickOption = (value) => {
            this.displayValues[value.value] = value.displayValue;
            this.optionClicked.emit(value);
            this.value = '';
        };
        const remove = (value) => {
            this.selectedValues = this.selectedValues.filter((v) => v !== value);
            this.selectedValueChanged.emit(this.selectedValues);
        };
        return (index.h(index.Host, { key: '96d56162f5aab099e32ba79e0411157f3da7202f' }, selectedValuesRender(this.makeList(this.selectedValues), this.removeDisabled ? null : remove), this.renderInfo.renderSingleInput([
            'comboboxtext',
            'text'
        ], {
            name: this.name,
            label: (_a = this.label) !== null && _a !== void 0 ? _a : this.name,
            disabled: this.disabled,
            value: this.value,
            valueChanged: (newValue) => this.value = FormDefinition.toString(newValue),
            validationResult: { valid: true, messages: [] },
            serverValidationError: {},
            renderInfo: this.renderInfo,
            currentFieldWrapper: (v) => v,
            touched: this.touched,
            onTouched: () => { this.touched = true; this.fieldTouched.emit(true); },
            additionalSettings: {
                options: (this.options || []).map((result) => {
                    return { value: result.value, name: result.displayValue };
                })
            }
        }), (this.value || !this.autocompleteUrl) && this.optionRender(this.options, clickOption), index.h("slot", { key: 'f91390ac7259749bab935c7e023796203812a221' })));
    }
    static get watchers() { return {
        "autocompleteUrl": [{
                "onValueUpdate": 0
            }],
        "value": [{
                "onValueUpdate": 0
            }]
    }; }
};
ApieComboboxInput.style = apieComboboxInputCss();

exports.apie_combobox_input = ApieComboboxInput;
