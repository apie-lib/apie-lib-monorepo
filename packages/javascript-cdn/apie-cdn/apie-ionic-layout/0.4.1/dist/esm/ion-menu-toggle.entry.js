import { r as registerInstance, a as getIonMode, h, H as Host } from './index-DbNvqFqw.js';
import { m as menuController } from './index-9kgFYDeN.js';
import { u as updateVisibility } from './menu-toggle-util-hKnEAg5M.js';
import './index-ZjP4CjeZ.js';
import './hardware-back-button-DI01S04q.js';
import './index-nezZJyxV.js';
import './helpers-CYcxG1V-.js';
import './animation-BpdUWQiE.js';

const menuToggleCss = () => `:host(.menu-toggle-hidden){display:none}`;

const MenuToggle = class {
    constructor(hostRef) {
        if (new.target === MenuToggle)
            registerInstance(this, hostRef);
        this.onClick = () => {
            return menuController.toggle(this.menu);
        };
        this.visible = false;
        this.menu = undefined;
        this.autoHide = true;
    }
    connectedCallback() {
        this.visibilityChanged();
    }
    async visibilityChanged() {
        this.visible = await updateVisibility(this.menu);
    }
    render() {
        const mode = getIonMode(this);
        const hidden = this.autoHide && !this.visible;
        return (h(Host, { key: '90e621f09792383f1badcc1b402b1ac7d08c5f98', onClick: this.onClick, "aria-hidden": hidden ? 'true' : null, class: {
                [mode]: true,
                'menu-toggle-hidden': hidden,
            } }, h("slot", { key: 'c0abdd1d91e9d80ee3704e3e374ebe1f29078460' })));
    }
};
MenuToggle.style = menuToggleCss();

export { MenuToggle as ion_menu_toggle };
