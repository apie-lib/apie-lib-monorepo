import type { Components, JSX } from "../types/components";

interface ApieClassDisplay extends Components.ApieClassDisplay, HTMLElement {}
export const ApieClassDisplay: {
    prototype: ApieClassDisplay;
    new (): ApieClassDisplay;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
