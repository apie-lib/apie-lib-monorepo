import type { Components, JSX } from "../types/components";

interface ApieStacktrace extends Components.ApieStacktrace, HTMLElement {}
export const ApieStacktrace: {
    prototype: ApieStacktrace;
    new (): ApieStacktrace;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
