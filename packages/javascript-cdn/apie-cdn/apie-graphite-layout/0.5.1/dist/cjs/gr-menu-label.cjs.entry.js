'use strict';

var index = require('./index-Br8lHLzc.js');

const menuLabelCss = () => `.gr-scroll-lock{overflow:hidden !important}:host{--font-style:normal;--font-weight:var(--gr-font-weight-normal);--line-height:var(--gr-line-height-normal);--background-color:transparent;--color:var(--gr-color-medium-tint);--padding-top:var(--gr-spacing-xx-small);--padding-start:var(--gr-spacing-x-large);--padding-end:var(--gr-spacing-x-large);--padding-bottom:var(--gr-spacing-xx-small);display:block;font-family:var(--gr-font-family);font-size:var(--gr-font-size-small);font-weight:var(--font-weight);font-style:var(--font-style);line-height:var(--line-height);letter-spacing:var(--gr-letter-spacing-normal);color:var(--color);padding-top:var(--padding-top);padding-left:var(--padding-start);padding-right:var(--padding-end);padding-bottom:var(--padding-bottom);user-select:none;text-align:left;box-sizing:border-box}:host *,:host *:before,:host *:after{box-sizing:inherit}`;

const MenuLabel = class {
    constructor(hostRef) {
        if (new.target === MenuLabel)
            index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, null, index.h("slot", null)));
    }
};
MenuLabel.style = menuLabelCss();

exports.gr_menu_label = MenuLabel;
