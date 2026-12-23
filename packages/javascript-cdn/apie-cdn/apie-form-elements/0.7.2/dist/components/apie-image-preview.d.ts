import type { Components, JSX } from "../types/components";

interface ApieImagePreview extends Components.ApieImagePreview, HTMLElement {}
export const ApieImagePreview: {
    prototype: ApieImagePreview;
    new (): ApieImagePreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
