import { r as registerInstance, h, H as Host } from './index-BWp6xnIq.js';

const menuDividerCss = () => `.gr-scroll-lock{overflow:hidden !important}:host{--margin-top:var(--gr-spacing-x-small);--margin-bottom:var(--gr-spacing-x-small);--border-color:var(--gr-panel-border-color);display:block;box-sizing:border-box}:host *,:host *:before,:host *:after{box-sizing:inherit}.menu-divider{border-top:solid 1px var(--border-color);margin-top:var(--margin-top);margin-left:0;margin-right:0;margin-bottom:var(--margin-bottom)}`;

const MenuDivider = class {
    constructor(hostRef) {
        if (new.target === MenuDivider)
            registerInstance(this, hostRef);
    }
    render() {
        return (h(Host, null, h("div", { class: "menu-divider", role: "separator", "aria-hidden": "true" })));
    }
};
MenuDivider.style = menuDividerCss();

export { MenuDivider as gr_menu_divider };
