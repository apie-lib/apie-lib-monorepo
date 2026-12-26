import { EventEmitter } from '../../stencil-public-runtime';
import { RenderInfo } from '../../utils/RenderInfo';
/**
 * Chat widget that talks to a server side chat endpoint. The endpoint holds the AI api key, so it is never known in the browser.
 * Like apie-form the elements are rendered with a RenderInfo, so layouts can replace how the chat is rendered.
 */
export declare class ApieChatAgent {
    /** Url of the endpoint that handles the chat messages. */
    endpoint: string;
    /** Page url sent as context to the agent. Defaults to the current path without the prefix of the endpoint (everything before _chat-agent). */
    pageUrl?: string;
    /** Page title sent as context to the agent. Defaults to document.title. */
    pageTitle?: string;
    /** Emitted when the agent changed data on the server, so the contents of the page can be refreshed. */
    chatAgentChanged: EventEmitter<void>;
    toggleLabel: string;
    placeholder: string;
    submitLabel: string;
    loadingLabel: string;
    unavailableText: string;
    open: boolean;
    renderInfo: RenderInfo;
    private messages;
    private input;
    private loading;
    private resolvePage;
    private send;
    private addMessage;
    render(): any;
}
