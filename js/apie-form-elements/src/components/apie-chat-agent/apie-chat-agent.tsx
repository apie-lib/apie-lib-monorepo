import { Component, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { ChatMessage, RenderInfo } from '../../utils/RenderInfo';
import { FallbackRenderInfo } from '../../utils/FallbackRenderInfo';

/**
 * Chat widget that talks to a server side chat endpoint. The endpoint holds the AI api key, so it is never known in the browser.
 * Like apie-form the elements are rendered with a RenderInfo, so layouts can replace how the chat is rendered.
 */
@Component({
  tag: 'apie-chat-agent',
  styleUrl: 'apie-chat-agent.css',
  shadow: true,
})
export class ApieChatAgent {
  /** Url of the endpoint that handles the chat messages. */
  @Prop() endpoint!: string;

  /** Page url sent as context to the agent. Defaults to the current path without the prefix of the endpoint (everything before _chat-agent). */
  @Prop() pageUrl?: string;

  /** Page title sent as context to the agent. Defaults to document.title. */
  @Prop() pageTitle?: string;

  /** Emitted when the agent changed data on the server, so the contents of the page can be refreshed. */
  @Event({ bubbles: true, composed: true }) chatAgentChanged: EventEmitter<void>;

  @Prop() toggleLabel: string = 'Chat';

  @Prop() placeholder: string = 'Ask something...';

  @Prop() submitLabel: string = 'Send';

  @Prop() loadingLabel: string = '...';

  @Prop() unavailableText: string = 'Chat agent is unavailable.';

  @Prop({ mutable: true }) open: boolean = false;

  @Prop() renderInfo: RenderInfo = new FallbackRenderInfo();

  @State() private messages: ChatMessage[] = [];

  @State() private input: string = '';

  @State() private loading: boolean = false;

  private resolvePage(): { url: string, title: string } {
    let url = this.pageUrl;
    if (url === undefined) {
      const base = new URL(this.endpoint, document.baseURI).pathname.replace(/_chat-agent$/, '');
      const path = window.location.pathname;
      url = path.indexOf(base) === 0 ? path.substring(base.length) : path;
    }
    return { url, title: this.pageTitle ?? document.title };
  }

  private async send(): Promise<void> {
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
    } catch (e) {
      this.addMessage({ role: 'assistant', content: this.unavailableText, error: true });
    } finally {
      this.loading = false;
    }
  }

  private addMessage(message: ChatMessage): void {
    this.messages = [...this.messages, message];
  }

  render() {
    const messages = this.messages.map((message, index) => this.renderInfo.renderChatMessage({ message, index }));
    const chatWindow = this.renderInfo.renderChatWindow(
      { open: this.open, loading: this.loading, loadingLabel: this.loadingLabel, messages: this.messages },
      messages.flat()
    );
    const form = <form onSubmit={(ev: Event) => { ev.preventDefault(); this.send(); }}>
      {this.renderInfo.renderChatInput({
        value: this.input,
        disabled: this.loading,
        placeholder: this.placeholder,
        onInput: (value: string) => { this.input = value; },
        onSubmit: () => { this.send(); },
      })}
      {this.renderInfo.renderChatSubmitButton({ disabled: this.loading, label: this.submitLabel, onSubmit: () => { this.send(); } })}
    </form>;
    return (
      <Host>
        {this.open && this.renderInfo.renderChatPanel(chatWindow, form)}
        {this.renderInfo.renderChatToggle({ open: this.open, label: this.toggleLabel, onToggle: () => { this.open = !this.open; } })}
      </Host>
    );
  }
}
