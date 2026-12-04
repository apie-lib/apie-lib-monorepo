import type { Components, JSX } from "../types/components";

interface ApiePdfPreview extends Components.ApiePdfPreview, HTMLElement {}
export const ApiePdfPreview: {
    prototype: ApiePdfPreview;
    new (): ApiePdfPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
