'use strict';

var index = require('./index-C12yz2Jc.js');
var theme = require('./theme-DbHdw1Nx.js');

const textCss = () => `:host(.ion-color){color:var(--ion-color-base)}`;

const Text = class {
    constructor(hostRef) {
        if (new.target === Text)
            index.registerInstance(this, hostRef);
        this.color = undefined;
    }
    render() {
        const mode = index.getIonMode(this);
        return (index.h(index.Host, { key: '4b76333b1ea5cab134b9dc1f5670c0d5a253fc32', class: theme.createColorClasses(this.color, {
                [mode]: true,
            }) }, index.h("slot", { key: '3dee5f16bc58b3d92547d910bd4f441a00ce2039' })));
    }
};
Text.style = textCss();

exports.ion_text = Text;
