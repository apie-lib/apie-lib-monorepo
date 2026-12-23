import type { Components, JSX } from "../types/components";

interface ApieFontPreview extends Components.ApieFontPreview, HTMLElement {}
export const ApieFontPreview: {
    prototype: ApieFontPreview;
    new (): ApieFontPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
