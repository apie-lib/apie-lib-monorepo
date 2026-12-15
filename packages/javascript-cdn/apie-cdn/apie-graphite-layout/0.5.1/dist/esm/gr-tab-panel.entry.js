import { r as registerInstance, h, a as getElement } from './index-BWp6xnIq.js';

const tabPanelCss = () => `:host{--padding:0;display:block}.tab-panel{border:solid 1px transparent;padding:var(--padding)}`;

const TabPanel = class {
    constructor(hostRef) {
        if (new.target === TabPanel)
            registerInstance(this, hostRef);
        this.name = '';
        this.active = false;
    }
    render() {
        const { active } = this;
        this.el.style.display = this.active ? 'block' : 'none';
        return (h("div", { part: "base", class: "tab-panel", role: "tabpanel", "aria-hidden": active ? 'false' : 'true' }, h("slot", null)));
    }
    get el() { return getElement(this); }
};
TabPanel.style = tabPanelCss();

export { TabPanel as gr_tab_panel };
