import type { Components, JSX } from "../types/components";

interface ApieUglyChatAgent extends Components.ApieUglyChatAgent, HTMLElement {}
export const ApieUglyChatAgent: {
    prototype: ApieUglyChatAgent;
    new (): ApieUglyChatAgent;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
