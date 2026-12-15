import type { Components, JSX } from "../types/components";

interface ApieCodePreview extends Components.ApieCodePreview, HTMLElement {}
export const ApieCodePreview: {
    prototype: ApieCodePreview;
    new (): ApieCodePreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
