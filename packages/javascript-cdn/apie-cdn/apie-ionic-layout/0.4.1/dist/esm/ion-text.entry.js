import { r as registerInstance, a as getIonMode, h, H as Host } from './index-DbNvqFqw.js';
import { c as createColorClasses } from './theme-DiVJyqlX.js';

const textCss = () => `:host(.ion-color){color:var(--ion-color-base)}`;

const Text = class {
    constructor(hostRef) {
        if (new.target === Text)
            registerInstance(this, hostRef);
        this.color = undefined;
    }
    render() {
        const mode = getIonMode(this);
        return (h(Host, { key: '4b76333b1ea5cab134b9dc1f5670c0d5a253fc32', class: createColorClasses(this.color, {
                [mode]: true,
            }) }, h("slot", { key: '3dee5f16bc58b3d92547d910bd4f441a00ce2039' })));
    }
};
Text.style = textCss();

export { Text as ion_text };
