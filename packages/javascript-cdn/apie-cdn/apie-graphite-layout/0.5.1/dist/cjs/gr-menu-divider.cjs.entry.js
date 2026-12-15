'use strict';

var index = require('./index-Br8lHLzc.js');

const menuDividerCss = () => `.gr-scroll-lock{overflow:hidden !important}:host{--margin-top:var(--gr-spacing-x-small);--margin-bottom:var(--gr-spacing-x-small);--border-color:var(--gr-panel-border-color);display:block;box-sizing:border-box}:host *,:host *:before,:host *:after{box-sizing:inherit}.menu-divider{border-top:solid 1px var(--border-color);margin-top:var(--margin-top);margin-left:0;margin-right:0;margin-bottom:var(--margin-bottom)}`;

const MenuDivider = class {
    constructor(hostRef) {
        if (new.target === MenuDivider)
            index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, null, index.h("div", { class: "menu-divider", role: "separator", "aria-hidden": "true" })));
    }
};
MenuDivider.style = menuDividerCss();

exports.gr_menu_divider = MenuDivider;
