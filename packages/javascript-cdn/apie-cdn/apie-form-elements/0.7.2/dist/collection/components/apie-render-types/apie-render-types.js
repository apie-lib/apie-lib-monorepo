import { Host, h } from "@stencil/core";
import { toFileList } from "../../utils/utils";
function renderHiddenField(data) {
    if (data.value instanceof File) {
        return h("input", { name: data.name, type: "file", class: "hidden-field", files: toFileList(data.value) });
    }
    if (data.value.indexOf("\n") > -1) {
        return h("textarea", { readonly: true, class: "hidden-field", name: data.name }, data.value);
    }
    return h("input", { type: "hidden", name: data.name, value: data.value });
}
export class ApieRenderTypes {
    constructor() {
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
        return (h(Host, { key: '8ad0704d2258e00e325ce51adf385e7a330f8eb7', id: 'a' + String(this.date).replace(/[\s\+\-\(\):]/g, '') }, this.csrfToken && h("input", { key: '42dc8f53561dceb34a3686ab9638184f5ebbf7df', type: "hidden", name: "_csrf", value: this.csrfToken }), this.getInternalFields().map(renderHiddenField), this.getSubmitFields().map(renderHiddenField), this.getHiddenFields().map(renderHiddenField)));
    }
    static get is() { return "apie-render-types"; }
    static get encapsulation() { return "scoped"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-render-types.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-render-types.css"]
        };
    }
    static get properties() {
        return {
            "value": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "Record<string, any>",
                    "resolved": "any | string",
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
                "getter": false,
                "setter": false,
                "defaultValue": "{}"
            },
            "csrfToken": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string|null",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "csrf-token",
                "defaultValue": "null"
            },
            "internalState": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "Record<string, any>",
                    "resolved": "any | string",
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
                "getter": false,
                "setter": false,
                "defaultValue": "{}"
            },
            "supportsMultipart": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "supports-multipart",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "storedMappedFiles": {},
            "date": {}
        };
    }
}
