import type { Components, JSX } from "../types/components";

interface ApieAudioPreview extends Components.ApieAudioPreview, HTMLElement {}
export const ApieAudioPreview: {
    prototype: ApieAudioPreview;
    new (): ApieAudioPreview;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
