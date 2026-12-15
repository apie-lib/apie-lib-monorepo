import type { Components, JSX } from "../types/components";

interface ApieFilePreview extends Components.ApieFilePreview, HTMLElement {}
export const ApieFilePreview: {
    prototype: ApieFilePreview;
    new (): ApieFilePreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
