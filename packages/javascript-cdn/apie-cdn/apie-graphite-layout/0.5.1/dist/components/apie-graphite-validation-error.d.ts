import type { Components, JSX } from "../types/components";

interface ApieGraphiteValidationError extends Components.ApieGraphiteValidationError, HTMLElement {}
export const ApieGraphiteValidationError: {
    prototype: ApieGraphiteValidationError;
    new (): ApieGraphiteValidationError;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
