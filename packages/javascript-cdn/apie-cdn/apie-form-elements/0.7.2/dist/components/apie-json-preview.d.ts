import type { Components, JSX } from "../types/components";

interface ApieJsonPreview extends Components.ApieJsonPreview, HTMLElement {}
export const ApieJsonPreview: {
    prototype: ApieJsonPreview;
    new (): ApieJsonPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
