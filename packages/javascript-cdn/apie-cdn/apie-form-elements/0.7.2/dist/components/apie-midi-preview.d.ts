import type { Components, JSX } from "../types/components";

interface ApieMidiPreview extends Components.ApieMidiPreview, HTMLElement {}
export const ApieMidiPreview: {
    prototype: ApieMidiPreview;
    new (): ApieMidiPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
