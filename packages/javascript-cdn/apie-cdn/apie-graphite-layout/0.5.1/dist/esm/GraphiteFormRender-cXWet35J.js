import { h } from './index-BWp6xnIq.js';
import { t as toString, a as toArray, i as isFileData, b as toFile, c as toFileList, d as toEmptyFileList, e as createErrorMessage } from './FormDefinition-Blj75P7h.js';
import { R as RenderInfo, F as FallbackRenderInfo } from './FallbackRenderInfo-BLIs1H9-.js';

async function openFileDialog(callback) {
    const [handle] = await window.showOpenFilePicker();
    const fileData = await handle.getFile();
    callback(fileData);
}
function renderFieldRow(content, state, fieldWrapOptions = {}) {
    const canEnterEmptyString = fieldWrapOptions.canEnterEmptyString !== false;
    const showServersideErrors = fieldWrapOptions.canShowServersideValidationErrors !== false;
    const showClientsideErrors = fieldWrapOptions.canShowClientsideValidationErrors !== false;
    // Centers the icons on the control. The padding compensates for the label above the control, so they line up with the input itself.
    const sideColumnStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', paddingTop: '34px', flex: '0 0 auto', width: '10%', minWidth: '3rem', boxSizing: 'border-box' };
    return h("div", { style: { display: 'flex', flexDirection: 'column' } }, h("div", { style: { width: "100%", display: "flex", alignItems: 'stretch' } }, h("div", { style: sideColumnStyle }, state.allowsNull && (!canEnterEmptyString || state.emptyStringAllowed) && h("gr-checkbox", { style: { '--gr-toggle-size': '2rem' }, disabled: state.disabled, checked: state.value !== null, onClick: (ev) => {
            state.onTouched();
            if (!ev.target.checked) {
                state.valueChanged(null);
            }
            else {
                state.valueChanged('');
            }
        } })), h("div", { style: { flex: "1 1 auto", minWidth: '0' } }, content), h("div", { style: sideColumnStyle }, (state.validationResult.valid && undefined === state.serverValidationError['']) ? h("div", { style: { color: 'green', fontSize: 'xx-large' } }, "\u2705") : h("div", { style: { color: 'green', filter: "grayscale(100%)", fontSize: 'xx-large' } }, "\u2705"))), showServersideErrors && Array.from(Object.entries(state.serverValidationError))
        .map((v) => {
        return h("div", { style: { width: '100%' } }, h("apie-graphite-validation-error", { message: toString(v[1]), valid: false }));
    }), showClientsideErrors && state.validationResult.messages.filter((v) => v.message && !v.serverSide)
        .map((v) => {
        return h("div", { style: { width: '100%' } }, h("apie-graphite-validation-error", { message: v.message, valid: v.valid }));
    }));
}
function renderGraphiteInput(state, type, subNodes = [], attributes = {}, canEnterEmptyString = true, wrapRow = true) {
    const messages = Array.from(Object.entries(state.serverValidationError))
        .map((v) => {
        return toString(v[1]);
    }).join("\n");
    const input = h("gr-input", Object.assign({ name: state.name, value: toString(state.value), type: type, label: state.label, disabled: state.disabled, invalid: !state.validationResult.valid || messages,
        // without the row wrapper nothing else shows the server errors
        invalidText: wrapRow ? undefined : messages }, attributes, { "onGr-change": (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); } }), subNodes);
    return wrapRow ? state.currentFieldWrapper(input, state, { canEnterEmptyString }) : input;
}
class GraphiteFormRender extends RenderInfo {
    constructor() {
        super(new FallbackRenderInfo());
        this.singleInputRenderers = {
            "date-display"(state) {
                return renderGraphiteInput(state, 'text', h("ion-icon", { slot: "end", icon: "calendar-outline" }));
            },
            "date-hours"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'HH', label: 'Hours', style: { "--padding-top": '4px' } });
            },
            "date-minutes"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'MM', label: 'Minutes', style: { "--padding-top": '4px' } });
            },
            "date-seconds"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'SS', label: 'Seconds', style: { "--padding-top": '4px' } });
            },
            "date-milliseconds"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'Ms', label: 'Milliseconds', style: { "--padding-top": '4px' } });
            },
            "date-microseconds"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: '000000', label: 'Microseconds', style: { "--padding-top": '4px' } });
            },
            "date-date"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'DD', label: 'Date', style: { "--padding-top": '4px' } });
            },
            "date-month"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'MM', label: 'Month', style: { "--padding-top": '4px' } });
            },
            "date-year"(state) {
                return renderGraphiteInput(state, 'number', [], { placeholder: 'YYYY', label: 'Year', style: { "--padding-top": '4px' } });
            },
            text(state) {
                return renderGraphiteInput(state, 'text');
            },
            number(state) {
                return renderGraphiteInput(state, 'number');
            },
            integer(state) {
                return renderGraphiteInput(state, 'number');
            },
            password(state) {
                return renderGraphiteInput(state, 'password', [], { togglePassword: Boolean(state.value) });
            },
            textarea(state) {
                const rows = toString(state.value).split("\n").length;
                return state.currentFieldWrapper(h("gr-textarea", { name: state.name, value: toString(state.value), disabled: state.disabled, label: state.label, "onGr-change": (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.value); }, rows: rows }), state);
            },
            file(state) {
                const file = isFileData(state.value) ? toFile(state.value) : (state.value instanceof File ? state.value : null);
                return state.currentFieldWrapper(h("div", null, h("div", { onClick: (ev) => { ev.stopImmediatePropagation(); openFileDialog(state.valueChanged); } }, h("input", { type: "file", style: { display: 'none' }, disabled: state.disabled, onInput: (ev) => { var _a; return state.valueChanged((_a = ev.target) === null || _a === void 0 ? void 0 : _a.files[0]); }, name: state.name, files: state.value ? toFileList(state.value) : toEmptyFileList() }), h("gr-input", { label: state.label, type: "text", placeholder: "no file selected", value: state.value ? state.value.name : 'no file selected', readonly: true }, state.value
                    ? []
                    : h("ion-icon", { slot: "end", icon: "cloud-upload" }))), file && h("apie-file-preview", { file: file })), state, {
                    canEnterEmptyString: false
                });
            },
            multi(state) {
                var _a;
                const value = new Set(toArray(state.value));
                function toggle(toggleValue) {
                    if (value.has(toggleValue)) {
                        value.delete(toggleValue);
                    }
                    else {
                        value.add(toggleValue);
                    }
                    state.valueChanged(Array.from(value));
                }
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper(h("gr-select", { label: state.label, value: state.value, disabled: true }, h("gr-menu-item", { value: state.value, checked: true }, toString(state.value))), state, {
                        canEnterEmptyString: false
                    });
                }
                return state.currentFieldWrapper(h("gr-select", { label: state.label, multiple: true, disabled: state.disabled, value: Array.from(value) }, state.additionalSettings.options.map((opt) => h("gr-menu-item", { value: opt.value, onClick: () => toggle(opt.value), checked: value.has(opt.value) }, opt.name))), state, {
                    canEnterEmptyString: false
                });
            },
            select(state) {
                var _a;
                if (!Array.isArray((_a = state.additionalSettings) === null || _a === void 0 ? void 0 : _a.options)) {
                    return state.currentFieldWrapper(h("gr-select", { label: state.label, value: state.value, disabled: true }, h("gr-menu-item", { value: state.value, checked: true }, toString(state.value))), state, {
                        canEnterEmptyString: false
                    });
                }
                return state.currentFieldWrapper(h("gr-select", { label: state.label, disabled: state.disabled, value: state.value }, state.additionalSettings.options.map((opt) => h("gr-menu-item", { value: opt.value, onClick: () => state.valueChanged(opt.value), checked: state.value === opt.value }, opt.name))), state, {
                    canEnterEmptyString: false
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
        return h("div", { style: { display: 'flex', width: '100%', margin: '1.5rem 0' } }, h("div", { style: { flex: '0 0 auto', width: '10%', minWidth: '3rem' } }), h("div", { style: { flex: '1 1 auto', minWidth: '0', display: 'flex', justifyContent: 'flex-end' } }, h("gr-button", { type: "submit", variant: "primary", disabled: state.disabled }, state.label)), h("div", { style: { flex: '0 0 auto', width: '10%', minWidth: '3rem' } }));
    }
    renderFormGroup(state, subElements, key = null) {
        return h("gr-field-group", { key: key !== null && key !== void 0 ? key : state.name, label: state.name }, subElements);
    }
    renderListOrMapRow(state, subElement) {
        if (Array.isArray(subElement) && subElement.length === 0) {
            return [];
        }
        if (!state.onRowRemove) {
            return subElement;
        }
        return h("gr-field-group", { horizontal: true, key: state.mappingKey, style: { '--align-fields': 'end' } }, subElement, h("gr-button", { onClick: () => state.onRowRemove() }, h("ion-icon", { slot: "icon-only", icon: "close-circle-outline" })));
    }
    renderAddItemToList(state) {
        return h("gr-button", { disabled: state.disabled, onClick: () => state.onRowAdd() }, "Add");
    }
    renderAddItemToMap(keyField, button) {
        return h("gr-field-group", { horizontal: true, style: { '--align-fields': 'end' } }, keyField, button);
    }
    createFieldWrapper() {
        return renderFieldRow;
    }
    renderChatToggle(state) {
        return h("gr-button", { variant: "primary", onClick: () => state.onToggle() }, state.label);
    }
    renderChatPanel(window, form) {
        return h("div", { style: { width: '320px', maxWidth: '90vw', marginBottom: '8px', background: '#fff', border: '1px solid #c7c7c7', borderRadius: '4px', boxShadow: '0 2px 12px rgba(0,0,0,.3)' } }, window, form);
    }
    renderChatMessage(state) {
        const isUser = state.message.role === 'user';
        const isMarkdown = !isUser && !state.message.error;
        return h("div", { key: state.index, style: { display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', margin: '4px 0' } }, h("div", { style: { maxWidth: '85%', whiteSpace: isMarkdown ? 'normal' : 'pre-wrap', padding: '6px 10px', borderRadius: '4px', background: state.message.error ? '#fdd' : (isUser ? '#e0ecff' : '#f1f1f1'), color: state.message.error ? 'red' : 'inherit' } }, isMarkdown ? h("apie-markdown-render", { markdown: state.message.content }) : state.message.content));
    }
    renderChatInput(state) {
        return h("gr-input", { style: { flex: '1' }, type: "text", disabled: state.disabled, placeholder: state.placeholder, value: state.value, onInput: (ev) => { var _a, _b; return state.onInput((_b = (_a = ev.target) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : ''); }, onKeyDown: (ev) => {
                if (ev.key === 'Enter') {
                    ev.preventDefault();
                    state.onSubmit();
                }
            } });
    }
    renderChatSubmitButton(state) {
        return h("gr-button", { variant: "primary", disabled: state.disabled, onClick: () => state.onSubmit() }, state.label);
    }
}

export { GraphiteFormRender as G };
