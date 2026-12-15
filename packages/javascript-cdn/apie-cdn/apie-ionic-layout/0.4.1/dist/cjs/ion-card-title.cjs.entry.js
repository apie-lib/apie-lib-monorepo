'use strict';

var index = require('./index-C12yz2Jc.js');
var theme = require('./theme-DbHdw1Nx.js');

const cardTitleIosCss = () => `:host{display:block;position:relative;color:var(--color)}:host(.ion-color){color:var(--ion-color-base)}:host{--color:var(--ion-text-color, #000);margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-size:1.75rem;font-weight:700;line-height:1.2}`;

const cardTitleMdCss = () => `:host{display:block;position:relative;color:var(--color)}:host(.ion-color){color:var(--ion-color-base)}:host{--color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-size:1.25rem;font-weight:500;line-height:1.2}`;

const CardTitle = class {
    constructor(hostRef) {
        if (new.target === CardTitle)
            index.registerInstance(this, hostRef);
        this.color = undefined;
    }
    render() {
        const mode = index.getIonMode(this);
        return (index.h(index.Host, { key: 'f904a0ca6489f147d03c9c5f9f2c5549cdb38d1a', role: "heading", "aria-level": "2", class: theme.createColorClasses(this.color, {
                'ion-inherit-color': true,
                [mode]: true,
            }) }, index.h("slot", { key: 'effb921de4ad8dfbbe318b3f692f4005812da7b1' })));
    }
};
CardTitle.style = {
    ios: cardTitleIosCss(),
    md: cardTitleMdCss()
};

exports.ion_card_title = CardTitle;
