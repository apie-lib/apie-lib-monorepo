import type { Components, JSX } from "../types/components";

interface ApieIonicForm extends Components.ApieIonicForm, HTMLElement {}
export const ApieIonicForm: {
    prototype: ApieIonicForm;
    new (): ApieIonicForm;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
