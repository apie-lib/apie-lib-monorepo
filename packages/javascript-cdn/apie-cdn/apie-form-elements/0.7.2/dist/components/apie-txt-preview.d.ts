import type { Components, JSX } from "../types/components";

interface ApieTxtPreview extends Components.ApieTxtPreview, HTMLElement {}
export const ApieTxtPreview: {
    prototype: ApieTxtPreview;
    new (): ApieTxtPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
