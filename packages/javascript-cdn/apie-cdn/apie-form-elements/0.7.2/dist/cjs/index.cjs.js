'use strict';

var FormDefinition = require('./FormDefinition-xYDgARPJ.js');
var index = require('./index-Dre3AFoh.js');

function toSingleError(error, value, initialValue) {
    if (error === null || error === undefined) {
        return {};
    }
    if (typeof value === 'object') {
        if (JSON.stringify(value) !== JSON.stringify(initialValue)) {
            return {};
        }
    }
    else if (value !== initialValue) {
        return {};
    }
    if (typeof error === 'string') {
        return { '': error };
    }
    return error;
}
class RenderInfo {
    constructor(parent = null) {
        this.parent = parent;
        this.singleInputRenderers = {};
    }
    getAvailabeInputTypes() {
        const list = Object.keys(this.singleInputRenderers);
        if (this.parent) {
            list.push(...this.parent.getAvailabeInputTypes());
        }
        return new Set(list);
    }
    createFieldWrapper() {
        return (content) => content;
    }
    getSingleInputRenderer(types) {
        for (let type of types) {
            if (this.singleInputRenderers[type]) {
                return this.singleInputRenderers[type];
            }
        }
        if (!this.parent) {
            throw new Error('No input renderer found for type: ' + types.join(', '));
        }
        return this.parent.getSingleInputRenderer(types);
    }
    renderSingleInput(types, input) {
        return this.getSingleInputRenderer(types)(input);
    }
    renderSubmitButton(state) {
        return index.h("input", { type: "submit", disabled: state.disabled, value: state.label });
    }
    renderFormGroup(state, subElements, key = null) {
        return index.h("div", { style: { width: '100%' }, key: key !== null && key !== void 0 ? key : state.name }, subElements);
    }
    renderValidationError(state, value) {
        const errorMessage = FormDefinition.createErrorMessage(state, value);
        if (errorMessage) {
            return index.h("div", { style: { color: state.serverSide ? 'red' : 'black' } }, "\u274C ", errorMessage);
        }
        return state.serverSide ? [] : index.h("div", { style: { color: 'green' } }, "\u2705 ", errorMessage);
    }
    renderUnmappedErrors(unmapped, validationErrors) {
        if (typeof validationErrors === 'string') {
            return this.renderValidationError({
                fieldType: 'constraint',
                inverseCheck: false,
                exactMatch: undefined,
                message: validationErrors,
                serverSide: true,
            }, undefined);
        }
        const errors = [];
        for (let error of unmapped) {
            const res = this.renderValidationError({
                fieldType: 'constraint',
                inverseCheck: false,
                exactMatch: undefined,
                message: validationErrors[error],
                serverSide: true,
            }, undefined);
            if (Array.isArray(res)) {
                errors.push(...res);
            }
            else {
                errors.push(res);
            }
        }
        return errors;
    }
    renderListOrMapRow(state, subElement) {
        return index.h("div", { style: { width: '100%' }, key: state.mappingKey }, subElement, state.onRowRemove && index.h("button", { type: "button", onClick: () => state.onRowRemove() }, "X"));
    }
    renderAddItemToList(state) {
        return index.h("button", { type: "button", disabled: state.disabled, onClick: () => state.onRowAdd() }, "Add");
    }
    renderAddItemToMap(keyField, button) {
        return [
            ...(Array.isArray(keyField) ? keyField : [keyField]),
            ...(Array.isArray(button) ? button : [button])
        ];
    }
    renderChatToggle(state) {
        return index.h("button", { type: "button", "aria-expanded": state.open ? 'true' : 'false', onClick: () => state.onToggle() }, state.label);
    }
    renderChatMessage(state) {
        if (state.message.role === 'assistant' && !state.message.error) {
            return index.h("div", { key: state.index, style: { margin: '4px 0' } }, index.h("apie-markdown-render", { markdown: state.message.content }));
        }
        return index.h("div", { key: state.index, style: { margin: '4px 0', whiteSpace: 'pre-wrap', fontWeight: state.message.role === 'user' ? 'bold' : 'normal', color: state.message.error ? 'red' : 'inherit' } }, state.message.content);
    }
    renderChatWindow(state, messages) {
        return index.h("div", { style: { height: '300px', overflowY: 'auto', padding: '8px' }, "aria-live": "polite", ref: (el) => {
                if (el) {
                    el.scrollTop = el.scrollHeight;
                }
            } }, messages, state.loading && index.h("div", { style: { margin: '4px 0', fontStyle: 'italic' } }, state.loadingLabel));
    }
    renderChatInput(state) {
        return index.h("input", { type: "text", autocomplete: "off", style: { flex: '1' }, disabled: state.disabled, placeholder: state.placeholder, value: state.value, onInput: (ev) => { var _a, _b; return state.onInput((_b = (_a = ev.target) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : ''); } });
    }
    renderChatSubmitButton(state) {
        return index.h("input", { type: "submit", disabled: state.disabled, value: state.label });
    }
    renderChatPanel(window, form) {
        return index.h("div", { style: { width: '320px', maxWidth: '90vw', border: '1px solid #888', borderRadius: '8px', background: '#fff', color: '#000' } }, window, form);
    }
}

function renderValidationResult(validationResult, serverSideError) {
    return [
        ((validationResult.valid && undefined === serverSideError['']) ? index.h("div", { style: { width: "5%", color: 'green' } }, "\u2705") : index.h("div", { style: { width: "5%", color: 'red' } }, "\u274C")),
        (Object.keys(serverSideError).length > 0 && index.h("div", { style: { width: "100%", color: 'red', fontWeight: 'bold', padding: '10px', backgroundColor: '#fdd' } }, Object.entries(serverSideError).map((v) => FormDefinition.toString(v[1])))),
        (validationResult.messages.filter((r) => !r.valid || !r.serverSide)
            .map((r) => {
            return index.h("div", { style: { width: "100%" } }, index.h("span", null, r.message), r.valid ? index.h("span", { style: { color: 'green' } }, "\u2705") : index.h("span", { style: { color: 'red' } }, "\u274C"));
        }))
    ];
}
function renderFieldRow(content, input, fieldWrapOptions = {}) {
    const canEnterEmptyString = fieldWrapOptions.canEnterEmptyString !== false;
    const hasValidationErrors = fieldWrapOptions.canShowClientsideValidationErrors !== false
        || fieldWrapOptions.canShowServersideValidationErrors !== false;
    const rows = [];
    if (input.optional) {
        rows.push(index.h("div", { style: { width: '5%' } }));
        if (input.value === undefined) {
            rows.push(index.h("div", { style: { width: '95%' } }, index.h("button", { onClick: () => {
                    this.onTouched();
                    if (input.initialData !== undefined) {
                        input.valueChanged(input.initialData);
                    }
                    else if (input.allowsNull) {
                        input.valueChanged(null);
                    }
                    else if (canEnterEmptyString) {
                        input.valueChanged('');
                    }
                    else {
                        input.valueChanged({});
                    }
                } }, input.label)));
        }
        else {
            rows.push(index.h("div", { style: { width: '95%' } }, index.h("button", { onClick: () => {
                    this.onTouched();
                    input.valueChanged(undefined);
                } }, "discard")));
        }
    }
    if (!input.optional || input.value !== undefined) {
        rows.push(index.h("div", { style: { width: '5%' } }, input.allowsNull && (!canEnterEmptyString || input.emptyStringAllowed) && index.h("input", { disabled: input.disabled, type: "checkbox", checked: input.value !== null, onClick: (ev) => {
                input.onTouched();
                if (!ev.target.checked) {
                    input.valueChanged(null);
                }
                else {
                    input.valueChanged('');
                }
            } })));
        rows.push(index.h("div", { style: { width: '90%' } }, content));
    }
    if (hasValidationErrors) {
        rows.push(renderValidationResult(input.validationResult, fieldWrapOptions.canShowServersideValidationErrors !== false ? input.serverValidationError : {}));
    }
    return index.h("div", { style: { width: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'left', justifyContent: 'left' } }, rows);
}
class FallbackRenderInfo extends RenderInfo {
    constructor() {
        super(null);
        this.singleInputRenderers = {
            text(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("input", { type: "text", disabled: disabled, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value) }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            combobox(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("apie-combobox-input", { name: state.name, label: state.label, disabled: disabled, value: FormDefinition.toString(state.internalState), selectedValues: state.value ? [FormDefinition.toString(state.value)] : [], options: state.additionalSettings.autocompleteUrl ? null : state.additionalSettings.options.map((v) => {
                            return { displayValue: v.name, value: v.value };
                        }), removeDisabled: true, touched: state.touched, autocompleteUrl: state.additionalSettings.autocompleteUrl, renderInfo: state.renderInfo, onValueChanged: (ev) => state.internalStateChanged(ev), onFieldTouched: () => state.onTouched(), onOptionClicked: (ev) => state.valueChanged(ev.detail.value), onSelectedValueChanged: (ev) => { var _a; return state.valueChanged((_a = ev.detail[0]) !== null && _a !== void 0 ? _a : null); } }),
                ], state);
            },
            comboboxtext(state) {
                return [
                    index.h("input", { type: "text", disabled: state.disabled, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value) }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ];
            },
            number(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("input", { type: "number", disabled: disabled, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value) }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            integer(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("input", { type: "number", step: "1", onBlur: () => state.onTouched(), disabled: disabled, onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value) }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            datetime(state) {
                var _a;
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("apie-php-date-input", { renderInfo: state.renderInfo, onBlur: () => state.onTouched(), disabled: disabled, onChange: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value), dateFormat: (_a = state.additionalSettings.dateFormat) !== null && _a !== void 0 ? _a : 'Y-m-d\\TH:i' }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state, {
                    canEnterEmptyString: false
                });
            },
            password(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper([
                    index.h("input", { type: "password", disabled: disabled, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: FormDefinition.toString(state.value) }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            textarea(state) {
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                const rows = Math.max(2, String(state.value).split("\n").length + 1);
                return state.currentFieldWrapper([
                    index.h("textarea", { disabled: disabled, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, rows: rows }, FormDefinition.toString(state.value)),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            hidden(state) {
                if (state.additionalSettings.forcedValue !== undefined && state.value !== state.additionalSettings.forcedValue) {
                    Promise.resolve().then(() => state.valueChanged(state.additionalSettings.forcedValue));
                }
                if (!state.validationResult.valid) {
                    return renderValidationResult(state.validationResult, state.serverValidationError);
                }
                return [];
            },
            file(state) {
                const file = FormDefinition.isFileData(state.value) ? FormDefinition.toFile(state.value) : (state.value instanceof File ? state.value : null);
                return state.currentFieldWrapper([
                    index.h("apie-file-preview", { file: file, uploadable: !state.disabled, onFileChange: (ev) => { state.valueChanged(ev.detail); state.onTouched(); } }),
                    (state.label && index.h("label", { htmlFor: state.name }, state.label)),
                ], state);
            },
            html(state) {
                const style = `
            .html-field {
              padding: 10px;
              border: 1px solid #ccc;
              border-radius: 5px;
              min-height: 200px;
              font-family: Arial, sans-serif;
              font-size: 14px;
              line-height: 1.5;
          }
            
          .html-field:empty:before {
              content: attr(placeholder);
              color: #999;
          }
            
          .html-field:focus {
              border-color: #007bff;
              outline: none;
              box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.2);
          }
            
          .html-field::selection {
              background-color: #007bff;
              color: #fff;
          }
            
          .html-field::-webkit-scrollbar {
              width: 8px;
          }
            
          .html-field::-webkit-scrollbar-thumb {
              background-color: #ccc;
              border-radius: 4px;
          }
            
          .html-field::-webkit-scrollbar-thumb:hover {
              background-color: #aaa;
          }
          .html-field.disabled {
            background-color: #f8f9fa; /* Light gray to indicate disabled */
            color: #6c757d; /* Muted text color */
            border-color: #e0e0e0;
            pointer-events: none; /* Prevent interaction */
        }
`;
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return state.currentFieldWrapper(index.h("div", { style: { margin: "5px", padding: "5px" } }, index.h("style", null, style), index.h("article", { contenteditable: !disabled, class: `html-field unhandled${disabled ? ' disabled' : ''}`, onBlur: () => state.onTouched(), onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.innerHTML); }, innerHTML: FormDefinition.toString(state.value) }), index.h("textarea", { style: { display: 'none' }, name: state.name, class: "unhandled-editor" }, state.value), index.h("label", { htmlFor: state.label }, state.label)), state);
            },
            select(state) {
                var _a;
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper([
                        index.h("select", { disabled: true }, index.h("option", { selected: true }, state.value)),
                        renderValidationResult(state.validationResult, state.serverValidationError)
                    ], state, {
                        canEnterEmptyString: false
                    });
                }
                const nullIsOption = FormDefinition.hasInputOptionValue(state, null);
                const disabled = state.disabled || (state.allowsNull && !nullIsOption && state.value === null);
                return state.currentFieldWrapper([
                    index.h("select", { disabled: disabled, onBlur: () => state.onTouched(), onChange: (ev) => state.valueChanged(ev.target.value) }, !FormDefinition.hasInputOptionValue(state, state.value) && index.h("option", { key: FormDefinition.toString(state.value), value: FormDefinition.toString(state.value), selected: true }, state.value), state.additionalSettings.options.map((opt) => index.h("option", { key: FormDefinition.toString(opt.value), value: FormDefinition.toString(opt.value), selected: state.value === opt.value }, opt.name))),
                ], state, {
                    canEnterEmptyString: !nullIsOption
                });
            },
            multi(state) {
                var _a;
                const value = new Set(FormDefinition.toArray(state.value));
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper([
                        index.h("select", { multiple: true, disabled: true }, index.h("option", { selected: true }, FormDefinition.toString(value))),
                        renderValidationResult(state.validationResult, state.serverValidationError)
                    ], state, {
                        canEnterEmptyString: false
                    });
                }
                const disabled = state.disabled || (state.allowsNull && state.value === null);
                return state.currentFieldWrapper([
                    index.h("select", { multiple: true, disabled: disabled, onBlur: () => state.onTouched(), onChange: (ev) => state.valueChanged(Array.from(ev.target.selectedOptions).map((option) => option.value)) }, state.additionalSettings.options.map((opt) => index.h("option", { value: FormDefinition.toString(opt.value), selected: value.has(opt.value) }, opt.name))),
                    renderValidationResult(state.validationResult, state.serverValidationError)
                ], state, {
                    canEnterEmptyString: false
                });
            },
            "null"(state) {
                const showValidationError = !state.validationResult.valid && state.validationResult.messages.length > 0;
                if (state.value !== null && !state.disabled) {
                    Promise.resolve().then(() => {
                        state.valueChanged(null);
                    });
                }
                return showValidationError
                    ? renderValidationResult(state.validationResult, state.serverValidationError)
                    : index.h("div", { style: { display: 'none' } });
            }
        };
    }
    ;
    createFieldWrapper() {
        return renderFieldRow;
    }
}

exports.clone = FormDefinition.clone;
exports.createErrorMessage = FormDefinition.createErrorMessage;
exports.findInShadowDoms = FormDefinition.findInShadowDoms;
exports.isFileData = FormDefinition.isFileData;
exports.toArray = FormDefinition.toArray;
exports.toEmptyFileList = FormDefinition.toEmptyFileList;
exports.toFile = FormDefinition.toFile;
exports.toFileList = FormDefinition.toFileList;
exports.toString = FormDefinition.toString;
exports.FallbackRenderInfo = FallbackRenderInfo;
exports.RenderInfo = RenderInfo;
exports.toSingleError = toSingleError;
