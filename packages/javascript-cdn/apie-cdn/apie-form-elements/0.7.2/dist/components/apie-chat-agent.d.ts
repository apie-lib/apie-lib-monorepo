import type { Components, JSX } from "../types/components";

interface ApieChatAgent extends Components.ApieChatAgent, HTMLElement {}
export const ApieChatAgent: {
    prototype: ApieChatAgent;
    new (): ApieChatAgent;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
