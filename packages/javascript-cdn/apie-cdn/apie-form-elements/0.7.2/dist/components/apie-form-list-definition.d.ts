import type { Components, JSX } from "../types/components";

interface ApieFormListDefinition extends Components.ApieFormListDefinition, HTMLElement {}
export const ApieFormListDefinition: {
    prototype: ApieFormListDefinition;
    new (): ApieFormListDefinition;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
