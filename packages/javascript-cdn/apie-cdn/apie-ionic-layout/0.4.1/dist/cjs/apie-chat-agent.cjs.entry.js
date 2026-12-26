'use strict';

var index = require('./index-C12yz2Jc.js');
var FallbackRenderInfo = require('./FallbackRenderInfo-7WN7bi_r.js');
require('./FormDefinition-CubW7Byw.js');

const apieChatAgentCss = () => `:host{display:block;font-family:sans-serif;font-size:14px}form{display:flex;border-top:1px solid #ccc}`;

const ApieChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieChatAgent)
            index.registerInstance(this, hostRef);
        this.chatAgentChanged = index.createEvent(this, "chatAgentChanged", 7);
        this.toggleLabel = 'Chat';
        this.placeholder = 'Ask something...';
        this.submitLabel = 'Send';
        this.loadingLabel = '...';
        this.unavailableText = 'Chat agent is unavailable.';
        this.open = false;
        this.renderInfo = new FallbackRenderInfo.FallbackRenderInfo();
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
        const form = index.h("form", { key: '31fda194f2322fe7c9b9b4cde106eed994ae00b4', onSubmit: (ev) => { ev.preventDefault(); this.send(); } }, this.renderInfo.renderChatInput({
            value: this.input,
            disabled: this.loading,
            placeholder: this.placeholder,
            onInput: (value) => { this.input = value; },
            onSubmit: () => { this.send(); },
        }), this.renderInfo.renderChatSubmitButton({ disabled: this.loading, label: this.submitLabel, onSubmit: () => { this.send(); } }));
        return (index.h(index.Host, { key: '3db8be397538d00f21f6de14352a1f4fc0a16360' }, this.open && this.renderInfo.renderChatPanel(chatWindow, form), this.renderInfo.renderChatToggle({ open: this.open, label: this.toggleLabel, onToggle: () => { this.open = !this.open; } })));
    }
};
ApieChatAgent.style = apieChatAgentCss();

exports.apie_chat_agent = ApieChatAgent;
