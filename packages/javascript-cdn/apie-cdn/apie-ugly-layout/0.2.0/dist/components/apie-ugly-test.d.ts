import type { Components, JSX } from "../types/components";

interface ApieUglyTest extends Components.ApieUglyTest, HTMLElement {}
export const ApieUglyTest: {
    prototype: ApieUglyTest;
    new (): ApieUglyTest;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
