'use strict';

var index = require('./index-Br8lHLzc.js');

const tabPanelCss = () => `:host{--padding:0;display:block}.tab-panel{border:solid 1px transparent;padding:var(--padding)}`;

const TabPanel = class {
    constructor(hostRef) {
        if (new.target === TabPanel)
            index.registerInstance(this, hostRef);
        this.name = '';
        this.active = false;
    }
    render() {
        const { active } = this;
        this.el.style.display = this.active ? 'block' : 'none';
        return (index.h("div", { part: "base", class: "tab-panel", role: "tabpanel", "aria-hidden": active ? 'false' : 'true' }, index.h("slot", null)));
    }
    get el() { return index.getElement(this); }
};
TabPanel.style = tabPanelCss();

exports.gr_tab_panel = TabPanel;
