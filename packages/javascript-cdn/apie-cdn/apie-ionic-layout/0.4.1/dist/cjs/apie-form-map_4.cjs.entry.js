'use strict';

var index = require('./index-C12yz2Jc.js');
var FallbackRenderInfo = require('./FallbackRenderInfo-9dOxK-IV.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');

const apieFormMapCss = () => `:host{display:block;width:100%;height:100%;box-sizing:border-box}`;

const ApieFormMap = class {
    constructor(hostRef) {
        if (new.target === ApieFormMap)
            index.registerInstance(this, hostRef);
        this.triggerChange = index.createEvent(this, "triggerChange", 7);
        this.label = null;
        this.types = '';
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
        this.enteredKey = '';
        this.touched = false;
    }
    onAddItemMap() {
        if (!this.value) {
            this.value = {};
        }
        this.value[this.enteredKey] = null;
        this.value = Object.assign({}, this.value);
        this.enteredKey = '';
        this.triggerChange.emit({
            name: this.name,
            value: this.value,
            force: true
        });
    }
    canNotAdd() {
        return this.enteredKey === ''
            || this.enteredKey === '__proto__'
            || (this.value && Object.hasOwnProperty.call(this.value, this.enteredKey));
    }
    removeFromList(node) {
        const nodeName = node.$attrs$.name;
        const keyName = nodeName.substring(this.name.length + 1, nodeName.length - 1);
        delete this.value[keyName];
        this.value = Object.assign({}, this.value);
        this.triggerChange.emit({
            name: this.name,
            value: this.value,
            force: true
        });
    }
    render() {
        const keyField = this.renderInfo.renderSingleInput(['map_key_field', 'text'], {
            name: '_internal' + this.name,
            label: 'Key',
            value: this.enteredKey,
            valueChanged: (newValue) => this.enteredKey = newValue !== null && newValue !== void 0 ? newValue : '',
            renderInfo: this.renderInfo,
            validationResult: {
                valid: true,
                messages: []
            },
            serverValidationError: {},
            touched: this.touched,
            onTouched: () => this.touched = true,
            currentFieldWrapper: this.renderInfo.createFieldWrapper(),
        });
        const addButton = this.renderInfo.renderAddItemToList({
            mappingKey: '__add' + this.enteredKey,
            disabled: this.canNotAdd(),
            isMap: true,
            label: 'Add',
            onRowAdd: () => this.onAddItemMap()
        });
        return (index.h(index.Host, { key: 'fc820ed3e19c8ab1b92edc7179fb3de02b92b22e' }, index.h("div", { key: '8593dbc859c7bfb6de02cf28dbc4436f2f87b4f4' }, this.subElements.filter((subElement) => {
            return !Array.isArray(subElement) || subElement.length > 0;
        }).map((subElement, index) => {
            return this.renderInfo.renderListOrMapRow({
                mappingKey: index,
                isMap: true,
                onRowRemove: () => this.removeFromList(subElement),
            }, subElement);
        })), this.renderInfo.renderAddItemToMap(keyField, addButton)));
    }
};
ApieFormMap.style = apieFormMapCss();

const apieFormSelectCss = () => `:host{display:block;width:100%;height:100%;box-sizing:border-box}`;

const ApieFormSelect = class {
    constructor(hostRef) {
        if (new.target === ApieFormSelect)
            index.registerInstance(this, hostRef);
        this.triggerChange = index.createEvent(this, "triggerChange", 7);
        this.triggerInternalState = index.createEvent(this, "triggerInternalState", 7);
        this.label = null;
        this.internalState = {};
        this.options = [];
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
        this.serverValidationError = {};
        this.touched = false;
    }
    renderSelect() {
        var _a, _b, _c;
        return this.renderInfo.renderSingleInput(['select'], {
            name: this.name,
            label: (_a = this.label) !== null && _a !== void 0 ? _a : undefined,
            value: (_c = (_b = this.internalState) === null || _b === void 0 ? void 0 : _b._split) !== null && _c !== void 0 ? _c : null,
            disabled: this.options.length === 0,
            valueChanged: (newValue) => {
                var _a, _b;
                const internalState = this.internalState ? Object.assign({}, this.internalState) : {};
                const prevSplit = (_a = internalState._split) !== null && _a !== void 0 ? _a : null;
                internalState._split = newValue;
                if (prevSplit) {
                    internalState[prevSplit] = this.value;
                }
                this.value = newValue ? ((_b = internalState[newValue]) !== null && _b !== void 0 ? _b : null) : null;
                this.internalState = internalState;
                this.triggerInternalState.emit({
                    name: this.name,
                    value: this.internalState,
                    force: true
                });
                this.triggerChange.emit({
                    name: this.name,
                    value: this.value,
                    force: true
                });
            },
            touched: this.touched,
            onTouched: () => this.touched = true,
            additionalSettings: {
                options: this.options,
            },
            validationResult: {
                valid: true,
                messages: []
            },
            serverValidationError: this.serverValidationError,
            renderInfo: this.renderInfo,
            currentFieldWrapper: this.renderInfo.createFieldWrapper(),
        });
    }
    componentWillLoad() {
        this.sanitizeInternalState();
    }
    sanitizeInternalState() {
        var _a;
        const curValue = this.internalState._split;
        for (let option of this.options) {
            if (option.value === curValue) {
                return;
            }
        }
        this.internalState._split = (_a = this.options[0]) === null || _a === void 0 ? void 0 : _a.value;
        this.internalState = Object.assign({}, this.internalState);
        this.triggerInternalState.emit({
            name: this.name,
            value: this.internalState,
            force: true
        });
    }
    render() {
        return (index.h(index.Host, { key: 'fede908b2233fc28da3128abaf85b543106ef679' }, index.h("div", { key: 'e29bdf07326045c8d03d1f7e7537c5683826125f' }, this.renderSelect(), index.h("slot", { key: '4b85cdb230a5c083b7e4029b945d7d1832ed643a' }))));
    }
    static get watchers() { return {
        "internalState": [{
                "sanitizeInternalState": 0
            }],
        "value": [{
                "sanitizeInternalState": 0
            }]
    }; }
};
ApieFormSelect.style = apieFormSelectCss();

const apieRenderTypesCss = () => `.sc-apie-render-types-h{display:block}textarea.hidden-field.sc-apie-render-types,input.hidden-field.sc-apie-render-types{visibility:hidden;position:absolute;overflow:hidden;width:0;height:0}`;

function renderHiddenField(data) {
    if (data.value instanceof File) {
        return index.h("input", { name: data.name, type: "file", class: "hidden-field", files: FormDefinition.toFileList(data.value) });
    }
    if (data.value.indexOf("\n") > -1) {
        return index.h("textarea", { readonly: true, class: "hidden-field", name: data.name }, data.value);
    }
    return index.h("input", { type: "hidden", name: data.name, value: data.value });
}
const ApieRenderTypes = class {
    constructor(hostRef) {
        if (new.target === ApieRenderTypes)
            index.registerInstance(this, hostRef);
        this.value = {};
        this.csrfToken = null;
        this.internalState = {};
        this.supportsMultipart = false;
        this.storedMappedFiles = new WeakMap();
        // workaround for loading the file in memory if supportsMultipart = false
        this.date = new Date();
    }
    getHiddenFields() {
        const res = [];
        const todoList = [[this.value, '_apie']];
        let todo;
        while (todo = todoList.pop()) {
            if (todo[0] === null || todo[0] === undefined) {
                res.push({ name: todo[1], value: 'null' });
                continue;
            }
            if (todo[0] instanceof File) {
                res.push({ name: todo[1], value: 'Psr\\Http\\Message\\UploadedFileInterface' });
                continue;
            }
            if (Array.isArray(todo[0])) {
                if (todo[0].length === 0) {
                    res.push({ name: todo[1], value: 'array' });
                }
                todoList.push(...todo[0].filter((value) => value !== undefined).map((value, index) => {
                    return [value, todo[1] + '[' + index + ']'];
                }));
                continue;
            }
            switch (typeof todo[0]) {
                case 'boolean':
                    res.push({ name: todo[1], value: todo[0] ? 'true' : 'false' });
                    continue;
                case 'number':
                case 'string':
                case 'bigint':
                    continue;
            }
            const entries = Object.entries(todo[0]);
            todoList.push(...entries.map((subEntry) => {
                return [subEntry[1], todo[1] + '[' + subEntry[0] + ']'];
            }));
            if (entries.length === 0) {
                res.push({ name: todo[1], value: 'object' });
            }
        }
        return res;
    }
    getInternalFields() {
        const res = [];
        const todoList = [[this.internalState, '_internal']];
        let todo;
        while (todo = todoList.pop()) {
            if (todo[0] === null || todo[0] === undefined) {
                continue;
            }
            if (Array.isArray(todo[0])) {
                todoList.push(...todo[0].map((value, index) => {
                    return [value, todo[1] + '[' + index + ']'];
                }));
                continue;
            }
            switch (typeof todo[0]) {
                case 'boolean':
                    continue;
                case 'string':
                    if (todo[0] !== '') {
                        res.push({ name: todo[1], value: String(todo[0]) });
                    }
                    continue;
                case 'number':
                case 'bigint':
                    res.push({ name: todo[1], value: String(todo[0]) });
                    continue;
            }
            const entries = Object.entries(todo[0]);
            todoList.push(...entries.map((subEntry) => {
                return [subEntry[1], todo[1] + '[' + subEntry[0] + ']'];
            }));
        }
        return res;
    }
    getSubmitFields() {
        const res = [];
        const todoList = [[this.value, 'form']];
        let todo;
        while (todo = todoList.pop()) {
            if (todo[0] === null || todo[0] === undefined) {
                continue;
            }
            if (todo[0] instanceof File) {
                if (this.supportsMultipart) {
                    res.push({ name: todo[1], value: todo[0] });
                }
                else {
                    if (this.storedMappedFiles.has(todo[0])) {
                        todo[0] = this.storedMappedFiles.get(todo[0]);
                    }
                    else {
                        const file = todo[0];
                        const reader = new FileReader();
                        reader.addEventListener("load", () => {
                            // convert image file to base64 string
                            this.storedMappedFiles.set(file, {
                                base64: String(reader.result).replace(/^data:[^;]+;base64,/, ''),
                                originalFilename: file.name
                            });
                            setTimeout(() => {
                                this.date = new Date();
                            }, 0);
                        }, false);
                        reader.readAsDataURL(file);
                    }
                }
            }
            if (Array.isArray(todo[0])) {
                todoList.push(...todo[0].map((value, index) => {
                    return [value, todo[1] + '[' + index + ']'];
                }));
                continue;
            }
            switch (typeof todo[0]) {
                case 'boolean':
                    continue;
                case 'number':
                case 'string':
                case 'bigint':
                    res.push({ name: todo[1], value: String(todo[0]) });
                    continue;
            }
            const entries = Object.entries(todo[0]);
            todoList.push(...entries.map((subEntry) => {
                return [subEntry[1], todo[1] + '[' + subEntry[0] + ']'];
            }));
        }
        return res;
    }
    render() {
        return (index.h(index.Host, { key: '8ad0704d2258e00e325ce51adf385e7a330f8eb7', id: 'a' + String(this.date).replace(/[\s\+\-\(\):]/g, '') }, this.csrfToken && index.h("input", { key: '42dc8f53561dceb34a3686ab9638184f5ebbf7df', type: "hidden", name: "_csrf", value: this.csrfToken }), this.getInternalFields().map(renderHiddenField), this.getSubmitFields().map(renderHiddenField), this.getHiddenFields().map(renderHiddenField)));
    }
};
ApieRenderTypes.style = apieRenderTypesCss();

const apieSingleInputCss = () => `:host{display:block;width:100%;box-sizing:border-box}`;

const ApieSingleInput = class {
    constructor(hostRef) {
        if (new.target === ApieSingleInput)
            index.registerInstance(this, hostRef);
        this.internalStateChanged = index.createEvent(this, "internalStateChanged", 7);
        this.touched = index.createEvent(this, "touched", 7);
        this.triggerChange = index.createEvent(this, "triggerChange", 7);
        this.valueRemoved = index.createEvent(this, "valueRemoved", 7);
        this.label = null;
        this.types = '';
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
        this.additionalSettings = {};
        this.serverValidationError = {};
        this.internalState = {};
        this.allowsNull = false;
        this.emptyStringAllowed = false;
        this.required = false;
        this.optional = false;
        this.isTouched = false;
        this.validationResult = {
            valid: true,
            messages: []
        };
    }
    sanitizeInput(newValue) {
        if (newValue === '') {
            if (!this.emptyStringAllowed && this.allowsNull) {
                return null;
            }
        }
        if (newValue === null) {
            if (!this.allowsNull && this.emptyStringAllowed) {
                return '';
            }
        }
        return newValue;
    }
    renderInput() {
        if (this.value === undefined) {
            Promise.resolve().then(() => {
                this.triggerChange.emit({ name: this.name, value: this.sanitizeInput(null) });
            });
        }
        return this.renderInfo.renderSingleInput(this.types.split(','), {
            name: this.name,
            label: this.label,
            value: this.value,
            additionalSettings: this.additionalSettings,
            valueChanged: (newValue) => {
                newValue = this.sanitizeInput(newValue);
                if (newValue !== this.value) {
                    this.value = newValue;
                    this.triggerChange.emit({ name: this.name, value: newValue });
                }
            },
            validationResult: this.validationResult,
            serverValidationError: this.serverValidationError,
            renderInfo: this.renderInfo,
            currentFieldWrapper: this.renderInfo.createFieldWrapper(),
            allowsNull: this.allowsNull,
            emptyStringAllowed: this.emptyStringAllowed,
            optional: this.optional,
            required: this.required,
            touched: this.isTouched,
            onTouched: () => { this.isTouched = true; this.touched.emit(); },
            // the default internal state is an object, which must not end up as '[object Object]' in text inputs
            internalState: typeof this.internalState === 'object' ? '' : FormDefinition.toString(this.internalState),
            internalStateChanged: (newValue) => {
                this.internalState = newValue;
                this.internalStateChanged.emit(this.internalState);
            }
        });
    }
    render() {
        return (index.h(index.Host, { key: '1d26bed49eea70f96fa6a25dad2f62c34046a6d0' }, this.renderInput(), index.h("slot", { key: '5b01e866e22b3fd0bb23b493a9336dff26e12066' })));
    }
};
ApieSingleInput.style = apieSingleInputCss();

exports.apie_form_map = ApieFormMap;
exports.apie_form_select = ApieFormSelect;
exports.apie_render_types = ApieRenderTypes;
exports.apie_single_input = ApieSingleInput;
