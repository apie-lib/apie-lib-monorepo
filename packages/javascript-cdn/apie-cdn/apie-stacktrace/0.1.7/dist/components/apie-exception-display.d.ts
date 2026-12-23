import type { Components, JSX } from "../types/components";

interface ApieExceptionDisplay extends Components.ApieExceptionDisplay, HTMLElement {}
export const ApieExceptionDisplay: {
    prototype: ApieExceptionDisplay;
    new (): ApieExceptionDisplay;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
