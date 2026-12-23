import type { Components, JSX } from "../types/components";

interface ApieRenderTypes extends Components.ApieRenderTypes, HTMLElement {}
export const ApieRenderTypes: {
    prototype: ApieRenderTypes;
    new (): ApieRenderTypes;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
