import { h } from './index-DbNvqFqw.js';
import { t as toString, a as toArray, b as toFileList, c as toEmptyFileList, d as createErrorMessage } from './FormDefinition-y6-YhZJS.js';
import { R as RenderInfo, F as FallbackRenderInfo } from './FallbackRenderInfo-dVaw1jU0.js';

async function openFileDialog(callback) {
    const [handle] = await window.showOpenFilePicker();
    const fileData = await handle.getFile();
    callback(fileData);
}
const flexBasis = { width: "100%", minWidth: 'fit', display: 'flex', alignItems: 'center', gap: '10px', flexBasis: 'auto', overflow: 'visible' };
function renderClientSideValidationErrors(state) {
    return state.validationResult.messages.filter((v) => v.message && !v.serverSide)
        .map((v) => {
        return h("ion-row", null, h("ion-col", null), h("ion-col", { size: "10" }, h("ion-note", null, v.message)), h("ion-col", null, h("ion-note", { style: { fontSize: 'xx-large', filter: (v.valid || !state.touched) ? "grayscale(0%)" : "grayscale(100%)", opacity: v.valid ? '100%' : '25%' } }, (v.valid || !state.touched) ? '✅' : '❌', h("br", null))));
    });
}
function renderServerSideValidationErrors(state) {
    return Object.keys(state.serverValidationError).length > 0 && h("ion-row", { class: "ion-align-items-center ion-no-padding", style: { color: 'red', fontWeight: 'bold', padding: '10px', backgroundColor: '#fdd' } }, h("ion-col", null), h("ion-col", { size: "10" }, Object.entries(state.serverValidationError).map((v) => toString(v[1]))));
}
function renderFieldRow(content, state, fieldWrapOptions = {}) {
    const canEnterEmptyString = fieldWrapOptions.canEnterEmptyString !== false;
    return h("ion-grid", null, h("ion-row", { class: "ion-align-items-center ion-no-padding", style: { alignContent: 'center', alignItems: 'center' } }, h("ion-col", null, state.allowsNull && (!canEnterEmptyString || state.emptyStringAllowed) && h("ion-toggle", { disabled: state.disabled, checked: state.value !== null, onClick: (ev) => {
            state.onTouched();
            if (!ev.target.checked) {
                state.valueChanged(null);
            }
            else {
                state.valueChanged('');
            }
        } })), h("ion-col", { size: "10" }, content), h("ion-col", null, (state.validationResult.valid && undefined === state.serverValidationError['']) ? h("div", { style: { color: 'green', fontSize: 'xx-large' } }, "\u2705") : h("div", { style: { color: 'green', filter: "grayscale(100%)", fontSize: 'xx-large' } }, "\u2705"))), renderServerSideValidationErrors(state), renderClientSideValidationErrors(state));
}
function renderIonInput(state, type, subNodes = [], attributes = {}, canEnterEmptyString = true, wrapRow = true) {
    const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
    const ionInput = h("ion-input", Object.assign({ style: { "--padding-top": '4px' }, class: (state.touched ? 'ion-touched' : '') + ((state.validationResult.valid && undefined === state.serverValidationError['']) ? '' : ' ion-invalid'), label: state.label, type: type, "label-placement": "floating", fill: "outline", disabled: disabled, onIonInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, onIonBlur: () => state.onTouched(), name: state.name, value: toString(state.value) }, attributes), subNodes);
    return wrapRow
        ? state.currentFieldWrapper(ionInput, state, { canEnterEmptyString }) : ionInput;
}
class IonicFormRender extends RenderInfo {
    constructor() {
        super(new FallbackRenderInfo());
        this.singleInputRenderers = {
            "date-display"(state) {
                return renderIonInput(state, 'text', h("ion-icon", { slot: "end", icon: "calendar-outline" }), { style: { "--padding-top": '4px' } }, false, false);
            },
            "date-hours"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'HH', label: 'Hours', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-minutes"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'MM', label: 'Minutes', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-seconds"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'SS', label: 'Seconds', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-milliseconds"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'Ms', label: 'Milliseconds', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-microseconds"(state) {
                return renderIonInput(state, 'number', [], { placeholder: '000000', label: 'Microseconds', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-date"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'DD', label: 'Date', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-month"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'MM', label: 'Month', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            "date-year"(state) {
                return renderIonInput(state, 'number', [], { placeholder: 'YYYY', label: 'Year', style: { "--padding-top": '4px', margin: "5px" } }, false, false);
            },
            text(state) {
                return renderIonInput(state, 'text');
            },
            number(state) {
                return renderIonInput(state, 'number');
            },
            integer(state) {
                return renderIonInput(state, 'number');
            },
            password(state) {
                return renderIonInput(state, 'password', state.value && h("ion-input-password-toggle", { slot: "end" }));
            },
            textarea(state) {
                return state.currentFieldWrapper(h("ion-textarea", { label: state.label, "label-placement": "floating", fill: "outline", "auto-grow": "true", disabled: state.disabled, onIonInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, name: state.name, value: toString(state.value) }), state);
            },
            file(state) {
                var _a;
                const disabled = state.disabled || (state.allowsNull && state.emptyStringAllowed && state.value === null);
                return h("ion-grid", null, h("ion-row", { class: "ion-align-items-center ion-no-padding", style: { alignContent: 'center', alignItems: 'center' }, onClick: (ev) => { ev.stopImmediatePropagation(); openFileDialog(state.valueChanged); } }, h("ion-col", null), h("ion-col", { size: "9" }, h("input", { type: "file", style: { display: 'none' }, disabled: disabled, onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.files[0]); }, name: state.name, files: state.value ? toFileList(state.value) : toEmptyFileList() }), h("ion-input", { style: ((_a = state.value) === null || _a === void 0 ? void 0 : _a.name) ? { "--padding-top": '4px' } : { "--padding-top": '4px', 'fontStyle': 'italic' }, label: state.label, "label-placement": state.value ? "floating" : 'stacked', fill: "outline", type: "text", placeholder: "no file selected", value: state.value ? state.value.name : 'no file selected', readonly: true }, state.value
                    ? []
                    : h("ion-icon", { slot: "end", icon: "cloud-upload" }))), h("ion-col", null, state.value && h("ion-icon", { icon: "close-circle-outline", onClick: (ev) => { ev.stopImmediatePropagation(); state.valueChanged(null); } })), h("ion-col", null, (state.validationResult.valid && undefined === state.serverValidationError['']) ? h("div", { style: { color: 'green', fontSize: 'xx-large' } }, "\u2705") : h("div", { style: { color: 'green', filter: "grayscale(100%)", fontSize: 'xx-large' } }, "\u2705"))), renderServerSideValidationErrors(state), renderClientSideValidationErrors(state));
            },
            multi(state) {
                var _a;
                const value = new Set(toArray(state.value));
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper(h("ion-select", { label: state.label, "label-placement": "floating", fill: "outline", value: state.value, disabled: true }, h("ion-select-option", { value: state.value }, toString(value))), state, {
                        canEnterEmptyString: false,
                    });
                }
                return state.currentFieldWrapper(h("ion-select", { interface: "popover", label: state.label, "label-placement": "floating", fill: "outline", multiple: true, disabled: state.disabled, value: Array.from(value), onIonChange: (ev) => state.valueChanged(ev.target.value) }, state.additionalSettings.options.map((opt) => h("ion-select-option", { value: toString(opt.value) }, opt.name))), state, {
                    canEnterEmptyString: false,
                });
            },
            select(state) {
                var _a;
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper(h("ion-select", { label: state.label, "label-placement": "floating", fill: "outline", value: state.value, disabled: true }, h("ion-select-option", { value: state.value }, state.value)), state, {
                        canEnterEmptyString: false,
                    });
                }
                return state.currentFieldWrapper(h("ion-select", { interface: "popover", label: state.label, "label-placement": "floating", fill: "outline", disabled: state.disabled, value: state.value, onIonChange: (ev) => state.valueChanged(ev.target.value) }, state.additionalSettings.options.map((opt) => h("ion-select-option", { value: toString(opt.value) }, opt.name))), state, {
                    canEnterEmptyString: false,
                });
            },
        };
    }
    renderValidationError(state, value) {
        const errorMessage = createErrorMessage(state, value);
        if (errorMessage && state.serverSide) {
            return h("ul", null, h("li", { style: errorMessage ? { color: '#B00' } : { color: '#080' } }, h("ion-icon", { name: errorMessage ? 'close-outline' : 'checkmark-outline' }), state.message));
        }
        const style = {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '15px',
            backgroundColor: '#f8d7da',
            color: '#721c24',
            border: '1px solid #f5c6cb',
            borderRadius: '5px',
            fontSize: '14px',
            margin: '15px',
            maxWidth: '100%',
        };
        const iconStyle = {
            margin: '10px',
            fontSize: '18px',
            color: '#721c24',
        };
        if (errorMessage) {
            return h("div", { style: style }, h("ion-icon", { name: "alert-circle-outline", style: iconStyle }), h("span", null, errorMessage));
        }
        return [];
    }
    renderSubmitButton(state) {
        return h("ion-button", { type: "submit", disabled: state.disabled }, state.label);
    }
    renderFormGroup(state, subElements, key = null) {
        return h("ion-list", { style: { width: "100%" }, key: key !== null && key !== void 0 ? key : state.name }, subElements.map((elm) => h("ion-item", { style: { width: "100%" }, class: "ion-margin-bottom ion-margin-top" }, elm)));
    }
    renderListOrMapRow(state, subElement) {
        if (Array.isArray(subElement) && subElement.length === 0) {
            return [];
        }
        if (!state.onRowRemove) {
            return subElement;
        }
        return h("div", { key: state.mappingKey, style: flexBasis }, subElement, h("ion-button", { type: "button", onClick: () => state.onRowRemove() }, h("ion-icon", { slot: "icon-only", icon: "close-circle-outline" })));
    }
    renderAddItemToList(state) {
        return h("ion-button", { type: "button", disabled: state.disabled, onClick: () => state.onRowAdd() }, "Add");
    }
    renderAddItemToMap(keyField, button) {
        return h("div", { style: flexBasis }, keyField, button);
    }
    createFieldWrapper() {
        return renderFieldRow;
    }
    renderChatToggle(state) {
        return h("ion-button", { onClick: () => state.onToggle() }, state.label);
    }
    renderChatPanel(window, form) {
        return h("ion-card", { style: { width: '320px', maxWidth: '90vw', margin: '0 0 8px 0' } }, h("ion-card-content", { style: { padding: '0' } }, window, form));
    }
    renderChatWindow(state, messages) {
        return h("ion-content", { style: { height: '300px', position: 'relative' }, ref: (el) => {
                var _a;
                if (el) {
                    (_a = el.getScrollElement) === null || _a === void 0 ? void 0 : _a.call(el).then((scroll) => scroll.scrollTo({ top: scroll.scrollHeight }));
                }
            } }, h("ion-list", { lines: "none" }, messages, state.loading && h("ion-item", null, h("ion-spinner", { name: "dots" }), h("ion-note", null, state.loadingLabel))));
    }
    renderChatMessage(state) {
        const isUser = state.message.role === 'user';
        const isMarkdown = !isUser && !state.message.error;
        return h("ion-item", { key: state.index }, h("ion-label", { class: "ion-text-wrap", color: state.message.error ? 'danger' : undefined, style: { whiteSpace: isMarkdown ? 'normal' : 'pre-wrap', fontWeight: isUser ? 'bold' : 'normal', textAlign: isUser ? 'right' : 'left' } }, isMarkdown ? h("apie-markdown-render", { markdown: state.message.content }) : state.message.content));
    }
    renderChatInput(state) {
        return h("ion-input", { style: { flex: '1' }, fill: "outline", type: "text", disabled: state.disabled, placeholder: state.placeholder, value: state.value, onIonInput: (ev) => { var _a, _b; return state.onInput((_b = (_a = ev.detail) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : ''); }, onKeyDown: (ev) => {
                if (ev.key === 'Enter') {
                    ev.preventDefault();
                    state.onSubmit();
                }
            } });
    }
    renderChatSubmitButton(state) {
        return h("ion-button", { disabled: state.disabled, onClick: () => state.onSubmit() }, state.label);
    }
}

export { IonicFormRender as I };
