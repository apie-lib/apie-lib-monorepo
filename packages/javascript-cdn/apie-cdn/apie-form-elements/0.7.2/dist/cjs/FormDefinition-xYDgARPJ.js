'use strict';

function isFileData(f) {
    return f !== null && typeof f === 'object' && f.originalFilename && f.base64;
}
function toFile(f) {
    const byteCharacters = atob(f.base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray]);
    return new File([blob], f.originalFilename, { type: 'text/plain' });
}
function toFileList(f) {
    const dataTransfer = new DataTransfer();
    if (isFileData(f)) {
        f = toFile(f);
    }
    if (f instanceof File) {
        dataTransfer.items.add(f);
    }
    return dataTransfer.files;
}
function toEmptyFileList() {
    const dataTransfer = new DataTransfer();
    return dataTransfer.files;
}
function toString(value) {
    if (value instanceof Set) {
        return Array.from(value).map((v) => toString(v)).join(', ');
    }
    if (value === true) {
        return 'on';
    }
    if (!value && value !== 0) {
        return '';
    }
    if (value instanceof File) {
        return value.name;
    }
    return String(value);
}
function toArray(value) {
    if (value === undefined || value === null || value instanceof File || typeof value === 'string' || typeof value === 'number' || value === true || value === false) {
        return [];
    }
    if (typeof value === 'object' && Object.hasOwnProperty.call(value, 0)) {
        const result = [];
        for (let counter = 0; Object.hasOwnProperty.call(value, counter); counter++) {
            result.push(value[counter]);
        }
        return result;
    }
    return Array.from(value);
}
function clone(value) {
    if (value === null) {
        return null;
    }
    if (typeof value !== 'object' || value instanceof File) {
        return value;
    }
    if (Array.isArray(value)) {
        const newArray = [];
        for (let i = 0; i < value.length; i++) {
            newArray[i] = clone(value[i]);
        }
        return newArray;
    }
    const newObject = {};
    Object.keys(value).forEach((key) => {
        newObject[key] = clone(value[key]);
    });
    return newObject;
}
function createErrorMessage(constraint, value) {
    const $testFn = constraint.inverseCheck ? (r) => !r : (r) => Boolean(r);
    const isSingleMessage = typeof constraint.message === 'string';
    const messages = isSingleMessage ? [constraint.message] : [];
    if (!isSingleMessage) {
        Object.entries(constraint.message).forEach(([_key, value]) => {
            messages.push(value);
        });
    }
    if ($testFn(constraint.exactMatch === value)) {
        return messages.length > 0 ? messages.join("\n") : null;
    }
    if (constraint.pattern && $testFn(!new RegExp(constraint.pattern).test(toString(value)))) {
        return messages.length > 0 ? messages.join("\n") : null;
    }
    return null;
}
function findInShadowDoms(selector, element = document.body) {
    var _a, _b;
    const found = element === null || element === void 0 ? void 0 : element.querySelector(selector);
    if (found) {
        return found;
    }
    if ('shadowRoot' in element) {
        const shadow = element.shadowRoot;
        if (shadow) {
            const found = findInShadowDoms(selector, shadow);
            if (found) {
                return found;
            }
        }
    }
    for (let i = 0; i < ((_b = (_a = element === null || element === void 0 ? void 0 : element.children) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0); i++) {
        const child = element.children[i];
        const found = findInShadowDoms(selector, child);
        if (found) {
            return found;
        }
    }
    return null;
}

function handlesValidationForField(input) {
    return ['group', 'map', 'list', 'single'].includes(input.fieldType);
}
function createFormFieldState(formField, definition) {
    const key = formField.name;
    if (definition.value[key] === undefined && formField.fieldType !== 'split') {
        definition.value[key] = formField.valueWhenMissing;
    }
    const initialValue = (definition.initialValue[key] === undefined && formField.fieldType !== 'split')
        ? formField.valueWhenMissing
        : definition.initialValue[key];
    return {
        form: formField,
        value: definition.value[key],
        initialValue,
        internalState: definition.internalState[key],
        validationErrors: definition.validationErrors[key],
    };
}
function toChildState(formField, state) {
    const key = formField.name;
    let value = (state === null || state === void 0 ? void 0 : state.value) ? state === null || state === void 0 ? void 0 : state.value[key] : undefined;
    if (value === undefined) {
        value = null;
        if (formField.fieldType !== 'split') {
            value = formField.valueWhenMissing;
        }
    }
    let initialValue = (state === null || state === void 0 ? void 0 : state.initialValue) ? state === null || state === void 0 ? void 0 : state.initialValue[key] : undefined;
    if (initialValue === undefined) {
        initialValue = null;
        if (formField.fieldType !== 'split') {
            initialValue = formField.valueWhenMissing;
        }
    }
    return {
        form: formField,
        value,
        initialValue,
        internalState: state.internalState ? state.internalState[key] : null,
        validationErrors: state.validationErrors ? state.validationErrors[key] : null,
    };
}
function hasInputOptionValue(state, value) {
    if (Array.isArray(state.additionalSettings.options)) {
        for (let option of state.additionalSettings.options) {
            if (option.value === value) {
                return true;
            }
        }
    }
    return false;
}
function changeForm(formField, state) {
    state = clone(state);
    state.form = formField;
    return state;
}
const FORM_FIELDS = [
    'apie-form-field-definition',
    'apie-form-group-definition',
    'apie-form-list-definition',
    'apie-form-map-definition',
    'apie-form-select-definition',
];
async function toFormField(list) {
    const fields = [];
    await Promise.all(Array.from(list).map(async (childNode) => {
        if (FORM_FIELDS.indexOf(String(childNode.nodeName).toLowerCase()) > -1 && !childNode.prototyped) {
            fields.push(await childNode.getDefinition());
            return childNode;
        }
        return null;
    }));
    return fields;
}
async function getFormConstraints(el) {
    const promises = [];
    for (let childNode of el.childNodes) {
        if (String(childNode.nodeName).toLowerCase() === 'apie-constraint-check-definition') {
            promises.push(childNode.getDefinition());
        }
    }
    return Promise.all(promises);
}
function isValid(value, constraint) {
    const result = constraint.inverseCheck ? (r) => !r : (r) => r;
    let exactMatch = constraint.exactMatch === value
        || (constraint.exactMatch === '' && value === null)
        || (constraint.exactMatch === null && value === '');
    if (constraint.exactMatch !== undefined && result(exactMatch)) {
        return false;
    }
    value = toString(value);
    if (constraint.maxLength !== undefined && result(value.length > constraint.maxLength)) {
        return false;
    }
    if (constraint.minLength !== undefined && result(value.length < constraint.minLength)) {
        return false;
    }
    if (constraint.pattern !== undefined && !result((new RegExp(constraint.pattern)).test(value))) {
        return false;
    }
    return true;
}
function validate(value, constraints) {
    const result = {
        valid: true,
        messages: []
    };
    for (let constraint of constraints) {
        let constraintIsValid = isValid(value, constraint);
        if (!constraintIsValid) {
            result.valid = false;
        }
        if (constraint.message !== undefined) {
            result.messages.push({
                valid: constraintIsValid,
                message: constraint.message,
                serverSide: constraint.serverSide,
            });
        }
    }
    return result;
}

exports.changeForm = changeForm;
exports.clone = clone;
exports.createErrorMessage = createErrorMessage;
exports.createFormFieldState = createFormFieldState;
exports.findInShadowDoms = findInShadowDoms;
exports.getFormConstraints = getFormConstraints;
exports.handlesValidationForField = handlesValidationForField;
exports.hasInputOptionValue = hasInputOptionValue;
exports.isFileData = isFileData;
exports.toArray = toArray;
exports.toChildState = toChildState;
exports.toEmptyFileList = toEmptyFileList;
exports.toFile = toFile;
exports.toFileList = toFileList;
exports.toFormField = toFormField;
exports.toString = toString;
exports.validate = validate;
