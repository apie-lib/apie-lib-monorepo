import type { Components, JSX } from "../types/components";

interface ApieFormFieldDefinition extends Components.ApieFormFieldDefinition, HTMLElement {}
export const ApieFormFieldDefinition: {
    prototype: ApieFormFieldDefinition;
    new (): ApieFormFieldDefinition;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
