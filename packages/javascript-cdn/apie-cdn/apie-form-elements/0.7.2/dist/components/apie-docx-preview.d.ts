import type { Components, JSX } from "../types/components";

interface ApieDocxPreview extends Components.ApieDocxPreview, HTMLElement {}
export const ApieDocxPreview: {
    prototype: ApieDocxPreview;
    new (): ApieDocxPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
