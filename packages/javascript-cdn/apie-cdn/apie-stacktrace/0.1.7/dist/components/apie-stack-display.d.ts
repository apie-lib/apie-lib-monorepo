import type { Components, JSX } from "../types/components";

interface ApieStackDisplay extends Components.ApieStackDisplay, HTMLElement {}
export const ApieStackDisplay: {
    prototype: ApieStackDisplay;
    new (): ApieStackDisplay;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
