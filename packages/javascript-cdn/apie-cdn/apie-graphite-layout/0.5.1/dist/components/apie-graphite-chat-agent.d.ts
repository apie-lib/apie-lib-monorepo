import type { Components, JSX } from "../types/components";

interface ApieGraphiteChatAgent extends Components.ApieGraphiteChatAgent, HTMLElement {}
export const ApieGraphiteChatAgent: {
    prototype: ApieGraphiteChatAgent;
    new (): ApieGraphiteChatAgent;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
