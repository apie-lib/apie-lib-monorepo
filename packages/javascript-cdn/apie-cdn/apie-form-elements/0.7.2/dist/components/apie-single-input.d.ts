import type { Components, JSX } from "../types/components";

interface ApieSingleInput extends Components.ApieSingleInput, HTMLElement {}
export const ApieSingleInput: {
    prototype: ApieSingleInput;
    new (): ApieSingleInput;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
