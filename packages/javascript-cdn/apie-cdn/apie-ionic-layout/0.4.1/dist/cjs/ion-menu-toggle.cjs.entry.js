'use strict';

var index = require('./index-C12yz2Jc.js');
var index$1 = require('./index-BdqkMGB5.js');
var menuToggleUtil = require('./menu-toggle-util-BP-QZPr7.js');
require('./index-D3mJ1Cix.js');
require('./hardware-back-button-BUv_Uwvq.js');
require('./index-CH3IFTaK.js');
require('./helpers-BUnIPfEr.js');
require('./animation-BfVCKNe-.js');

const menuToggleCss = () => `:host(.menu-toggle-hidden){display:none}`;

const MenuToggle = class {
    constructor(hostRef) {
        if (new.target === MenuToggle)
            index.registerInstance(this, hostRef);
        this.onClick = () => {
            return index$1.menuController.toggle(this.menu);
        };
        this.visible = false;
        this.menu = undefined;
        this.autoHide = true;
    }
    connectedCallback() {
        this.visibilityChanged();
    }
    async visibilityChanged() {
        this.visible = await menuToggleUtil.updateVisibility(this.menu);
    }
    render() {
        const mode = index.getIonMode(this);
        const hidden = this.autoHide && !this.visible;
        return (index.h(index.Host, { key: '90e621f09792383f1badcc1b402b1ac7d08c5f98', onClick: this.onClick, "aria-hidden": hidden ? 'true' : null, class: {
                [mode]: true,
                'menu-toggle-hidden': hidden,
            } }, index.h("slot", { key: 'c0abdd1d91e9d80ee3704e3e374ebe1f29078460' })));
    }
};
MenuToggle.style = menuToggleCss();

exports.ion_menu_toggle = MenuToggle;
