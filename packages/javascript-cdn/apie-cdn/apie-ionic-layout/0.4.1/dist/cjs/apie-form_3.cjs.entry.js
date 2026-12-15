'use strict';

var index = require('./index-C12yz2Jc.js');
var FormDefinition = require('./FormDefinition-CubW7Byw.js');
var FallbackRenderInfo = require('./FallbackRenderInfo-9dOxK-IV.js');
var helpers = require('./helpers-BUnIPfEr.js');
var theme = require('./theme-DbHdw1Nx.js');

const apieFormCss = () => `:host{display:block;width:100%;height:100%;box-sizing:border-box}`;

const ApieForm = class {
    constructor(hostRef) {
        if (new.target === ApieForm)
            index.registerInstance(this, hostRef);
        this.action = window.location.href;
        this.method = 'post';
        this.submitLabel = 'Submit';
        this.csrfToken = null;
        this.value = {};
        this.internalState = {};
        this.validationErrors = {};
        this.supportsMultipart = false;
        this.debugMode = false;
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
        this.polymorphicColumnName = undefined;
        this.polymorphicFormDefinition = undefined;
        this.instantiated = false;
    }
    onInternalStateUpdate(fieldNamePath, value) {
        if (fieldNamePath.length === 0) {
            // todo ensure {}
            this.internalState = value;
            return;
        }
        let ptr = this.internalState;
        let fieldName = fieldNamePath[0];
        if (fieldNamePath.length === 1) {
            ptr[fieldName] = value;
            this.internalState = Object.assign({}, this.internalState);
            return;
        }
        while (fieldNamePath.length > 1) {
            fieldName = fieldNamePath.shift();
            if (!Object.prototype.hasOwnProperty.call(ptr, fieldName)) {
                ptr[fieldName] = {};
            }
            ptr = ptr[fieldName];
        }
        fieldName = fieldNamePath.shift();
        ptr[fieldName] = value;
        this.internalState = Object.assign({}, this.internalState);
    }
    onFieldUpdate(fieldNamePath, value) {
        if (fieldNamePath.length === 0) {
            // todo ensure {}
            this.value = value;
            return;
        }
        let ptr = this.value;
        let fieldName = fieldNamePath[0];
        if (fieldNamePath.length === 1) {
            if (value === undefined) {
                delete ptr[fieldName];
            }
            else {
                ptr[fieldName] = value;
            }
            this.value = Object.assign({}, this.value);
            return;
        }
        while (fieldNamePath.length > 1) {
            fieldName = fieldNamePath.shift();
            if (!Object.prototype.hasOwnProperty.call(ptr, fieldName) || ptr[fieldName] === null || typeof ptr[fieldName] !== 'object') {
                ptr[fieldName] = {};
            }
            ptr = ptr[fieldName];
        }
        fieldName = fieldNamePath.shift();
        if (value === undefined) {
            delete ptr[fieldName];
        }
        else {
            ptr[fieldName] = value;
        }
        this.value = Object.assign({}, this.value);
    }
    getItem(fieldNamePath) {
        let fieldNamePathCopy = fieldNamePath.slice(0);
        let ptr = this.value;
        let fieldName;
        while (fieldNamePathCopy.length > 0) {
            fieldName = fieldNamePathCopy.shift();
            ptr = ptr[fieldName] ? ptr[fieldName] : [];
        }
        return ptr;
    }
    onAddItemList(fieldNamePath) {
        const ptr = FormDefinition.toArray(this.getItem(fieldNamePath)).slice(0);
        ptr.push(null);
        this.onFieldUpdate(fieldNamePath, ptr);
    }
    removeFromList(fieldNamePath, index) {
        const ptr = FormDefinition.toArray(this.getItem(fieldNamePath)).slice(0);
        ptr.splice(index, 1);
        this.onFieldUpdate(fieldNamePath, ptr);
    }
    renderRootField(formField, formDefinition) {
        const formFieldState = FormDefinition.createFormFieldState(formField, formDefinition);
        return this.renderInfo.renderListOrMapRow({
            mappingKey: formField.name,
            isMap: true,
        }, this.renderField(formFieldState, []));
    }
    async onDefinitionIdChange(newValue) {
        const definition = await new Promise((resolve, reject) => {
            const id = setInterval(() => {
                if (!this.instantiated || this.definitionId !== newValue) {
                    clearInterval(id);
                    reject(new Error('definitionId changed or component destroyed'));
                }
                const definition = document.getElementById(this.definitionId);
                if (definition) {
                    clearInterval(id);
                    resolve(definition);
                }
            });
        });
        this.formDefinition = await definition.getDefinition();
    }
    updateDefinitionIdOnPolymorphicDefinition() {
        if (!this.polymorphicColumnName) {
            return;
        }
        this.definitionId = this.value[this.polymorphicColumnName] ? FormDefinition.toString(this.value[this.polymorphicColumnName]) : undefined;
    }
    renderPolymorphicSelection() {
        if (!this.polymorphicFormDefinition) {
            return [];
        }
        return this.renderInfo.renderSingleInput(['polymorphic_select', 'select'], {
            name: this.polymorphicColumnName,
            label: 'type',
            value: this.value[this.polymorphicColumnName],
            disabled: !this.polymorphicColumnName || Object.entries(this.polymorphicFormDefinition).length === 0,
            valueChanged: (newValue) => {
                this.value[this.polymorphicColumnName] = newValue;
                this.updateDefinitionIdOnPolymorphicDefinition();
                this.value = Object.assign({}, this.value);
            },
            touched: !this.polymorphicColumnName,
            onTouched: () => { },
            additionalSettings: {
                options: Object.entries(this.polymorphicFormDefinition)
                    .map(([value, name]) => { return { name, value }; }),
            },
            validationResult: {
                valid: true,
                messages: []
            },
            serverValidationError: FallbackRenderInfo.toSingleError(this.validationErrors[this.polymorphicColumnName], this.value[this.polymorphicColumnName], this.initialValue[this.polymorphicColumnName]),
            renderInfo: this.renderInfo,
            currentFieldWrapper: this.renderInfo.createFieldWrapper(),
        });
    }
    formName(prefixes) {
        if (prefixes.length === 0) {
            return 'form';
        }
        return 'form[' + prefixes.join('][') + ']';
    }
    renderField(state, prefixes, key = null) {
        var _a, _b, _c, _d, _e, _f, _g;
        const newPrefix = [...prefixes, state.form.name];
        const validationResult = FormDefinition.validate(state.value, state.form.constraints);
        if (state.form.fieldType === 'single') {
            return index.h("apie-single-input", { key: key !== null && key !== void 0 ? key : state.form.name, name: this.formName(newPrefix), types: state.form.types.join(','), label: state.form.label, value: state.value, allowsNull: state.form.allowsNull, optional: state.form.optional, internalState: state.internalState, onInternalStateChanged: (ev) => this.onInternalStateUpdate(newPrefix.slice(0), ev), emptyStringAllowed: state.form.emptyStringAllowed, required: state.form.required, renderInfo: this.renderInfo, additionalSettings: state.form.additionalSettings, onTriggerChange: (ev) => { this.onFieldUpdate(newPrefix.slice(0), ev.detail.value); }, validationResult: validationResult, serverValidationError: FallbackRenderInfo.toSingleError(state.validationErrors, state.value, state.initialValue) });
        }
        if (state.form.fieldType === 'group') {
            const subElements = [];
            let index = 0;
            const unmappedValidationErrors = new Set(Object.keys((_a = state.validationErrors) !== null && _a !== void 0 ? _a : {}));
            for (let formField of state.form.fields) {
                let newState = FormDefinition.toChildState(formField, state);
                if (FormDefinition.handlesValidationForField(formField)) {
                    unmappedValidationErrors.delete(formField.name);
                }
                subElements.push(this.renderField(newState, newPrefix, index));
                index++;
            }
            subElements.push(this.renderInfo.renderUnmappedErrors(unmappedValidationErrors, state.validationErrors));
            return this.renderInfo.renderFormGroup({
                name: state.form.name,
                label: state.form.label,
                value: state.value,
            }, subElements, key);
        }
        if (state.form.fieldType === 'map') {
            const subElements = [];
            const formName = this.formName(newPrefix);
            const list = Array.from(Object.entries((_b = state.value) !== null && _b !== void 0 ? _b : {}));
            const unmappedValidationErrors = new Set(Object.keys((_c = state.validationErrors) !== null && _c !== void 0 ? _c : {}));
            for (let index = 0; index < list.length; index++) {
                const subFormField = FormDefinition.clone(state.form.subField);
                subFormField.name = String(list[index][0]);
                if (FormDefinition.handlesValidationForField(subFormField)) {
                    unmappedValidationErrors.delete(subFormField.name);
                }
                let newState = FormDefinition.toChildState(subFormField, state);
                subElements.push(this.renderField(newState, newPrefix, index));
            }
            subElements.push(this.renderInfo.renderUnmappedErrors(unmappedValidationErrors, state.validationErrors));
            return index.h("apie-form-map", { key: key !== null && key !== void 0 ? key : state.form.name, subElements: subElements, name: formName, types: state.form.types.join(','), label: state.form.label, value: state.value, renderInfo: this.renderInfo, onTriggerChange: (ev) => { ev.detail.name === formName && this.onFieldUpdate(newPrefix, ev.detail.value); } });
        }
        if (state.form.fieldType === 'list') {
            const subElements = [];
            const list = FormDefinition.toArray(state.value).slice(0);
            const unmappedValidationErrors = new Set(Object.keys((_d = state.validationErrors) !== null && _d !== void 0 ? _d : {}));
            for (let index = 0; index < list.length; index++) {
                const subFormField = FormDefinition.clone(state.form.subField);
                subFormField.name = String(index);
                if (FormDefinition.handlesValidationForField(subFormField)) {
                    unmappedValidationErrors.delete(subFormField.name);
                }
                let newState = FormDefinition.toChildState(subFormField, state);
                subElements.push(this.renderInfo.renderListOrMapRow({
                    mappingKey: index,
                    isMap: false,
                    onRowRemove: () => this.removeFromList(newPrefix.slice(0), index),
                }, this.renderField(newState, newPrefix, index)));
            }
            subElements.push(this.renderInfo.renderAddItemToList({
                mappingKey: '__add' + (key !== null && key !== void 0 ? key : 'unknown'),
                isMap: true,
                label: 'Add',
                disabled: false,
                onRowAdd: () => this.onAddItemList(newPrefix.slice(0))
            }));
            subElements.push(this.renderInfo.renderUnmappedErrors(unmappedValidationErrors, state.validationErrors));
            return this.renderInfo.renderFormGroup({
                name: state.form.name,
                label: state.form.label,
                value: state.value,
            }, subElements, key !== null && key !== void 0 ? key : state.form.name);
        }
        if (state.form.fieldType === 'split') {
            const formName = this.formName(newPrefix);
            const selected = (_f = (_e = state.internalState) === null || _e === void 0 ? void 0 : _e._split) !== null && _f !== void 0 ? _f : null;
            let selectedField = null;
            for (let subField of state.form.subFields) {
                if (subField.value === selected) {
                    selectedField = subField;
                    break;
                }
            }
            return [
                index.h("apie-form-select", { key: key !== null && key !== void 0 ? key : state.form.name, name: formName, label: state.form.label, value: state.value, options: state.form.subFields, renderInfo: this.renderInfo, internalState: (_g = state.internalState) !== null && _g !== void 0 ? _g : {}, onTriggerChange: (ev) => { ev.detail.name === formName && this.onFieldUpdate(newPrefix, ev.detail.value); }, onTriggerInternalState: (ev) => { ev.detail.name === formName && this.onInternalStateUpdate(newPrefix, ev.detail.value); } }),
                selectedField && this.renderField(FormDefinition.changeForm(selectedField.definition, state), prefixes, key + '_subform')
            ];
        }
        console.log(state);
        return index.h("div", null);
    }
    renderSubmitButton() {
        return this.renderInfo.renderSubmitButton({
            label: this.submitLabel,
            disabled: false
        });
    }
    getCalculatedAction() {
        return String(this.action || '').replace(/\{([a-zA-Z0-9]+)\}/g, (_match, cp1) => {
            var _a;
            return String((_a = this.value[cp1]) !== null && _a !== void 0 ? _a : '');
        });
    }
    connectedCallback() {
        this.instantiated = true;
        if (!this.initialValue) {
            this.initialValue = FormDefinition.clone(this.value);
        }
        if (this.polymorphicFormDefinition) {
            this.updateDefinitionIdOnPolymorphicDefinition();
        }
        if (this.definitionId) {
            this.onDefinitionIdChange(this.definitionId);
        }
    }
    disconnectedCallback() {
        this.instantiated = false;
    }
    render() {
        var _a, _b;
        const formDefinition = (_a = this.formDefinition) !== null && _a !== void 0 ? _a : null;
        if (!formDefinition) {
            return index.h(index.Host, null, this.renderPolymorphicSelection());
        }
        const state = {
            form: formDefinition,
            csrfToken: this.csrfToken,
            value: this.value,
            initialValue: this.initialValue,
            internalState: this.internalState,
            validationErrors: this.validationErrors,
        };
        const fields = [];
        const unmappedValidationErrors = new Set(Object.keys((_b = state.validationErrors) !== null && _b !== void 0 ? _b : {}));
        formDefinition.fields.forEach((formField) => {
            fields.push(this.renderRootField(formField, state));
            if (FormDefinition.handlesValidationForField(formField)) {
                unmappedValidationErrors.delete(formField.name);
            }
        });
        fields.push(this.renderInfo.renderUnmappedErrors(unmappedValidationErrors, state.validationErrors));
        return (index.h(index.Host, null, this.debugMode && index.h("pre", null, JSON.stringify(this.value, (_key, value) => {
            if (value instanceof File) {
                return { name: value.name, type: value.type, lastModified: value.lastModified, size: value.size };
            }
            return value;
        }, 4)), this.renderPolymorphicSelection(), index.h("slot", null), this.renderInfo.renderFormGroup({
            name: '',
            value: this.value,
        }, fields, null), index.h("form", { action: this.getCalculatedAction(), method: this.method, enctype: this.supportsMultipart ? 'multipart/form-data' : 'application/x-www-form-urlencoded' }, index.h("apie-render-types", { value: this.value, csrfToken: this.csrfToken, internalState: this.internalState, supportsMultipart: this.supportsMultipart }), this.renderSubmitButton())));
    }
    static get watchers() { return {
        "definitionId": [{
                "onDefinitionIdChange": 0
            }],
        "polymorphicFormDefinition": [{
                "updateDefinitionIdOnPolymorphicDefinition": 0
            }],
        "polymorphicColumnName": [{
                "updateDefinitionIdOnPolymorphicDefinition": 0
            }]
    }; }
};
ApieForm.style = apieFormCss();

const cardIosCss = () => `:host{--ion-safe-area-left:0px;--ion-safe-area-right:0px;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;background:var(--background);color:var(--color);font-family:var(--ion-font-family, inherit);contain:content;overflow:hidden}:host(.ion-color){background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.card-disabled){cursor:default;opacity:0.3;pointer-events:none}.card-native{font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;width:100%;min-height:var(--min-height);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:inherit}.card-native::-moz-focus-inner{border:0}button,a{cursor:pointer;user-select:none;-webkit-user-drag:none}ion-ripple-effect{color:var(--ripple-color)}:host{--background:var(--ion-card-background, var(--ion-item-background, var(--ion-background-color, #fff)));--color:var(--ion-card-color, var(--ion-item-color, var(--ion-color-step-600, var(--ion-text-color-step-400, #666666))));-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:16px;margin-inline-end:16px;margin-top:24px;margin-bottom:24px;border-radius:8px;transition:transform 500ms cubic-bezier(0.12, 0.72, 0.29, 1);font-size:0.875rem;box-shadow:0 4px 16px rgba(0, 0, 0, 0.12)}:host(.ion-activated){transform:scale3d(0.97, 0.97, 1)}`;

const cardMdCss = () => `:host{--ion-safe-area-left:0px;--ion-safe-area-right:0px;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;display:block;position:relative;background:var(--background);color:var(--color);font-family:var(--ion-font-family, inherit);contain:content;overflow:hidden}:host(.ion-color){background:var(--ion-color-base);color:var(--ion-color-contrast)}:host(.card-disabled){cursor:default;opacity:0.3;pointer-events:none}.card-native{font-family:inherit;font-size:inherit;font-style:inherit;font-weight:inherit;letter-spacing:inherit;text-decoration:inherit;text-indent:inherit;text-overflow:inherit;text-transform:inherit;text-align:inherit;white-space:inherit;color:inherit;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;width:100%;min-height:var(--min-height);transition:var(--transition);border-width:var(--border-width);border-style:var(--border-style);border-color:var(--border-color);outline:none;background:inherit}.card-native::-moz-focus-inner{border:0}button,a{cursor:pointer;user-select:none;-webkit-user-drag:none}ion-ripple-effect{color:var(--ripple-color)}:host{--background:var(--ion-card-background, var(--ion-item-background, var(--ion-background-color, #fff)));--color:var(--ion-card-color, var(--ion-item-color, var(--ion-color-step-550, var(--ion-text-color-step-450, #737373))));-webkit-margin-start:10px;margin-inline-start:10px;-webkit-margin-end:10px;margin-inline-end:10px;margin-top:10px;margin-bottom:10px;border-radius:4px;font-size:0.875rem;box-shadow:0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)}`;

const Card = class {
    constructor(hostRef) {
        if (new.target === Card)
            index.registerInstance(this, hostRef);
        this.inheritedAriaAttributes = {};
        this.color = undefined;
        this.button = false;
        this.type = 'button';
        this.disabled = false;
        this.download = undefined;
        this.href = undefined;
        this.rel = undefined;
        this.routerDirection = 'forward';
        this.routerAnimation = undefined;
        this.target = undefined;
    }
    componentWillLoad() {
        this.inheritedAriaAttributes = helpers.inheritAttributes(this.el, ['aria-label']);
    }
    isClickable() {
        return this.href !== undefined || this.button;
    }
    renderCard(mode) {
        const clickable = this.isClickable();
        if (!clickable) {
            return [index.h("slot", null)];
        }
        const { href, routerAnimation, routerDirection, inheritedAriaAttributes } = this;
        const TagType = clickable ? (href === undefined ? 'button' : 'a') : 'div';
        const attrs = TagType === 'button'
            ? { type: this.type }
            : {
                download: this.download,
                href: this.href,
                rel: this.rel,
                target: this.target,
            };
        return (index.h(TagType, Object.assign({}, attrs, inheritedAriaAttributes, { class: "card-native", part: "native", disabled: this.disabled, onClick: (ev) => theme.openURL(href, ev, routerDirection, routerAnimation) }), index.h("slot", null), clickable && mode === 'md' && index.h("ion-ripple-effect", null)));
    }
    render() {
        const mode = index.getIonMode(this);
        return (index.h(index.Host, { key: '8584300522f382ee8891c039d71da82533dfa36a', class: theme.createColorClasses(this.color, {
                [mode]: true,
                'card-disabled': this.disabled,
                'ion-activatable': this.isClickable(),
            }) }, this.renderCard(mode)));
    }
    get el() { return index.getElement(this); }
};
Card.style = {
    ios: cardIosCss(),
    md: cardMdCss()
};

const cardContentIosCss = () => `ion-card-content{display:block;position:relative}.card-content-ios{-webkit-padding-start:20px;padding-inline-start:20px;-webkit-padding-end:20px;padding-inline-end:20px;padding-top:20px;padding-bottom:20px;font-size:1rem;line-height:1.4}.card-content-ios h1{margin-left:0;margin-right:0;margin-top:0;margin-bottom:2px;font-size:1.5rem;font-weight:normal}.card-content-ios h2{margin-left:0;margin-right:0;margin-top:2px;margin-bottom:2px;font-size:1rem;font-weight:normal}.card-content-ios h3,.card-content-ios h4,.card-content-ios h5,.card-content-ios h6{margin-left:0;margin-right:0;margin-top:2px;margin-bottom:2px;font-size:0.875rem;font-weight:normal}.card-content-ios p{margin-left:0;margin-right:0;margin-top:0;margin-bottom:2px;font-size:0.875rem}ion-card-header+.card-content-ios{padding-top:0}`;

const cardContentMdCss = () => `ion-card-content{display:block;position:relative}.card-content-md{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:13px;padding-bottom:13px;font-size:0.875rem;line-height:1.5}.card-content-md h1{margin-left:0;margin-right:0;margin-top:0;margin-bottom:2px;font-size:1.5rem;font-weight:normal}.card-content-md h2{margin-left:0;margin-right:0;margin-top:2px;margin-bottom:2px;font-size:1rem;font-weight:normal}.card-content-md h3,.card-content-md h4,.card-content-md h5,.card-content-md h6{margin-left:0;margin-right:0;margin-top:2px;margin-bottom:2px;font-size:0.875rem;font-weight:normal}.card-content-md p{margin-left:0;margin-right:0;margin-top:0;margin-bottom:2px;font-size:0.875rem;font-weight:normal;line-height:1.5}ion-card-header+.card-content-md{padding-top:0}`;

const CardContent = class {
    constructor(hostRef) {
        if (new.target === CardContent)
            index.registerInstance(this, hostRef);
    }
    render() {
        const mode = index.getIonMode(this);
        return (index.h(index.Host, { key: '2a2d0b48aad4b83990a1748fce60e772514eb223', class: {
                [mode]: true,
                // Used internally for styling
                [`card-content-${mode}`]: true,
            } }));
    }
};
CardContent.style = {
    ios: cardContentIosCss(),
    md: cardContentMdCss()
};

exports.apie_form = ApieForm;
exports.ion_card = Card;
exports.ion_card_content = CardContent;
