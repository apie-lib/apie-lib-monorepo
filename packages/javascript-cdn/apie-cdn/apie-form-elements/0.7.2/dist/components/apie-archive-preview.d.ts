import type { Components, JSX } from "../types/components";

interface ApieArchivePreview extends Components.ApieArchivePreview, HTMLElement {}
export const ApieArchivePreview: {
    prototype: ApieArchivePreview;
    new (): ApieArchivePreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
