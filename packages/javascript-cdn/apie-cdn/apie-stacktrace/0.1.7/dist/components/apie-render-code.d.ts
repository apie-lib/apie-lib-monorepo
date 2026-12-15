import type { Components, JSX } from "../types/components";

interface ApieRenderCode extends Components.ApieRenderCode, HTMLElement {}
export const ApieRenderCode: {
    prototype: ApieRenderCode;
    new (): ApieRenderCode;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
