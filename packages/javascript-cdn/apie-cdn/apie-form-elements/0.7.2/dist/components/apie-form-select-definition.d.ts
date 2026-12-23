import type { Components, JSX } from "../types/components";

interface ApieFormSelectDefinition extends Components.ApieFormSelectDefinition, HTMLElement {}
export const ApieFormSelectDefinition: {
    prototype: ApieFormSelectDefinition;
    new (): ApieFormSelectDefinition;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
