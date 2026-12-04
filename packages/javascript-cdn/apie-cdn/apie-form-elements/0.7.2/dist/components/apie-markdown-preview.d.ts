import type { Components, JSX } from "../types/components";

interface ApieMarkdownPreview extends Components.ApieMarkdownPreview, HTMLElement {}
export const ApieMarkdownPreview: {
    prototype: ApieMarkdownPreview;
    new (): ApieMarkdownPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
