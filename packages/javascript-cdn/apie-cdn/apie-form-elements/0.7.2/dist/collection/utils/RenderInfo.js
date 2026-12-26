import { h } from "@stencil/core";
import { createErrorMessage } from "./utils";
export function toSingleError(error, value, initialValue) {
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
export class RenderInfo {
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
        return h("input", { type: "submit", disabled: state.disabled, value: state.label });
    }
    renderFormGroup(state, subElements, key = null) {
        return h("div", { style: { width: '100%' }, key: key !== null && key !== void 0 ? key : state.name }, subElements);
    }
    renderValidationError(state, value) {
        const errorMessage = createErrorMessage(state, value);
        if (errorMessage) {
            return h("div", { style: { color: state.serverSide ? 'red' : 'black' } }, "\u274C ", errorMessage);
        }
        return state.serverSide ? [] : h("div", { style: { color: 'green' } }, "\u2705 ", errorMessage);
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
        return h("div", { style: { width: '100%' }, key: state.mappingKey }, subElement, state.onRowRemove && h("button", { type: "button", onClick: () => state.onRowRemove() }, "X"));
    }
    renderAddItemToList(state) {
        return h("button", { type: "button", disabled: state.disabled, onClick: () => state.onRowAdd() }, "Add");
    }
    renderAddItemToMap(keyField, button) {
        return [
            ...(Array.isArray(keyField) ? keyField : [keyField]),
            ...(Array.isArray(button) ? button : [button])
        ];
    }
    renderChatToggle(state) {
        return h("button", { type: "button", "aria-expanded": state.open ? 'true' : 'false', onClick: () => state.onToggle() }, state.label);
    }
    renderChatMessage(state) {
        if (state.message.role === 'assistant' && !state.message.error) {
            return h("div", { key: state.index, style: { margin: '4px 0' } }, h("apie-markdown-render", { markdown: state.message.content }));
        }
        return h("div", { key: state.index, style: { margin: '4px 0', whiteSpace: 'pre-wrap', fontWeight: state.message.role === 'user' ? 'bold' : 'normal', color: state.message.error ? 'red' : 'inherit' } }, state.message.content);
    }
    renderChatWindow(state, messages) {
        return h("div", { style: { height: '300px', overflowY: 'auto', padding: '8px' }, "aria-live": "polite", ref: (el) => {
                if (el) {
                    el.scrollTop = el.scrollHeight;
                }
            } }, messages, state.loading && h("div", { style: { margin: '4px 0', fontStyle: 'italic' } }, state.loadingLabel));
    }
    renderChatInput(state) {
        return h("input", { type: "text", autocomplete: "off", style: { flex: '1' }, disabled: state.disabled, placeholder: state.placeholder, value: state.value, onInput: (ev) => { var _a, _b; return state.onInput((_b = (_a = ev.target) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : ''); } });
    }
    renderChatSubmitButton(state) {
        return h("input", { type: "submit", disabled: state.disabled, value: state.label });
    }
    renderChatPanel(window, form) {
        return h("div", { style: { width: '320px', maxWidth: '90vw', border: '1px solid #888', borderRadius: '8px', background: '#fff', color: '#000' } }, window, form);
    }
}
