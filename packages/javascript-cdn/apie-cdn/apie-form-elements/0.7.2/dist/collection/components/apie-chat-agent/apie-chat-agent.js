import { Host, h } from "@stencil/core";
import { FallbackRenderInfo } from "../../utils/FallbackRenderInfo";
/**
 * Chat widget that talks to a server side chat endpoint. The endpoint holds the AI api key, so it is never known in the browser.
 * Like apie-form the elements are rendered with a RenderInfo, so layouts can replace how the chat is rendered.
 */
export class ApieChatAgent {
    constructor() {
        this.toggleLabel = 'Chat';
        this.placeholder = 'Ask something...';
        this.submitLabel = 'Send';
        this.loadingLabel = '...';
        this.unavailableText = 'Chat agent is unavailable.';
        this.open = false;
        this.renderInfo = new FallbackRenderInfo();
        this.messages = [];
        this.input = '';
        this.loading = false;
    }
    resolvePage() {
        var _a;
        let url = this.pageUrl;
        if (url === undefined) {
            const base = new URL(this.endpoint, document.baseURI).pathname.replace(/_chat-agent$/, '');
            const path = window.location.pathname;
            url = path.indexOf(base) === 0 ? path.substring(base.length) : path;
        }
        return { url, title: (_a = this.pageTitle) !== null && _a !== void 0 ? _a : document.title };
    }
    async send() {
        const text = this.input.trim();
        if (!text || this.loading) {
            return;
        }
        this.input = '';
        this.messages = [...this.messages, { role: 'user', content: text }];
        this.loading = true;
        try {
            const response = await fetch(this.endpoint, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: this.messages.filter((message) => !message.error).map(({ role, content }) => ({ role, content })),
                    page: this.resolvePage(),
                }),
            });
            const data = await response.json();
            this.addMessage(data.reply
                ? { role: 'assistant', content: data.reply }
                : { role: 'assistant', content: data.error || this.unavailableText, error: true });
            if (data.refresh) {
                this.chatAgentChanged.emit();
            }
        }
        catch (e) {
            this.addMessage({ role: 'assistant', content: this.unavailableText, error: true });
        }
        finally {
            this.loading = false;
        }
    }
    addMessage(message) {
        this.messages = [...this.messages, message];
    }
    render() {
        const messages = this.messages.map((message, index) => this.renderInfo.renderChatMessage({ message, index }));
        const chatWindow = this.renderInfo.renderChatWindow({ open: this.open, loading: this.loading, loadingLabel: this.loadingLabel, messages: this.messages }, messages.flat());
        const form = h("form", { key: '31fda194f2322fe7c9b9b4cde106eed994ae00b4', onSubmit: (ev) => { ev.preventDefault(); this.send(); } }, this.renderInfo.renderChatInput({
            value: this.input,
            disabled: this.loading,
            placeholder: this.placeholder,
            onInput: (value) => { this.input = value; },
            onSubmit: () => { this.send(); },
        }), this.renderInfo.renderChatSubmitButton({ disabled: this.loading, label: this.submitLabel, onSubmit: () => { this.send(); } }));
        return (h(Host, { key: '3db8be397538d00f21f6de14352a1f4fc0a16360' }, this.open && this.renderInfo.renderChatPanel(chatWindow, form), this.renderInfo.renderChatToggle({ open: this.open, label: this.toggleLabel, onToggle: () => { this.open = !this.open; } })));
    }
    static get is() { return "apie-chat-agent"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-chat-agent.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-chat-agent.css"]
        };
    }
    static get properties() {
        return {
            "endpoint": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Url of the endpoint that handles the chat messages."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "endpoint"
            },
            "pageUrl": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Page url sent as context to the agent. Defaults to the current path without the prefix of the endpoint (everything before _chat-agent)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "page-url"
            },
            "pageTitle": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Page title sent as context to the agent. Defaults to document.title."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "page-title"
            },
            "toggleLabel": {
                "type": "string",
                "mutable": false,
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "toggle-label",
                "defaultValue": "'Chat'"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder",
                "defaultValue": "'Ask something...'"
            },
            "submitLabel": {
                "type": "string",
                "mutable": false,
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "submit-label",
                "defaultValue": "'Send'"
            },
            "loadingLabel": {
                "type": "string",
                "mutable": false,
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "loading-label",
                "defaultValue": "'...'"
            },
            "unavailableText": {
                "type": "string",
                "mutable": false,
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
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "unavailable-text",
                "defaultValue": "'Chat agent is unavailable.'"
            },
            "open": {
                "type": "boolean",
                "mutable": true,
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
                "reflect": false,
                "attribute": "open",
                "defaultValue": "false"
            },
            "renderInfo": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "RenderInfo",
                    "resolved": "RenderInfo",
                    "references": {
                        "RenderInfo": {
                            "location": "import",
                            "path": "../../utils/RenderInfo",
                            "id": "src/utils/RenderInfo.tsx::RenderInfo",
                            "referenceLocation": "RenderInfo"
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
                "defaultValue": "new FallbackRenderInfo()"
            }
        };
    }
    static get states() {
        return {
            "messages": {},
            "input": {},
            "loading": {}
        };
    }
    static get events() {
        return [{
                "method": "chatAgentChanged",
                "name": "chatAgentChanged",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the agent changed data on the server, so the contents of the page can be refreshed."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
}
