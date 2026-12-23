import type { Components, JSX } from "../types/components";

interface Apie3dsPreview extends Components.Apie3dsPreview, HTMLElement {}
export const Apie3dsPreview: {
    prototype: Apie3dsPreview;
    new (): Apie3dsPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
