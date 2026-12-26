import type { Components, JSX } from "../types/components";

interface ApieMarkdownRender extends Components.ApieMarkdownRender, HTMLElement {}
export const ApieMarkdownRender: {
    prototype: ApieMarkdownRender;
    new (): ApieMarkdownRender;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
