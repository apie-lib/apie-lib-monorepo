import type { Components, JSX } from "../types/components";

interface ApieHtmlPreview extends Components.ApieHtmlPreview, HTMLElement {}
export const ApieHtmlPreview: {
    prototype: ApieHtmlPreview;
    new (): ApieHtmlPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
