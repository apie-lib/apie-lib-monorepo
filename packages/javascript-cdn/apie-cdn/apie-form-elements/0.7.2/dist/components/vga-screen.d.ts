import type { Components, JSX } from "../types/components";

interface VgaScreen extends Components.VgaScreen, HTMLElement {}
export const VgaScreen: {
    prototype: VgaScreen;
    new (): VgaScreen;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
