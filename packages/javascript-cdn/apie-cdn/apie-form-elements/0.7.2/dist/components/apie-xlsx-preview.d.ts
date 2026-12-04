import type { Components, JSX } from "../types/components";

interface ApieXlsxPreview extends Components.ApieXlsxPreview, HTMLElement {}
export const ApieXlsxPreview: {
    prototype: ApieXlsxPreview;
    new (): ApieXlsxPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
