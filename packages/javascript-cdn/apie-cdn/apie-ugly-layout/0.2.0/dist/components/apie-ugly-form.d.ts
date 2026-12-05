import type { Components, JSX } from "../types/components";

interface ApieUglyForm extends Components.ApieUglyForm, HTMLElement {}
export const ApieUglyForm: {
    prototype: ApieUglyForm;
    new (): ApieUglyForm;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
