'use strict';

var index = require('./index-C12yz2Jc.js');

const thumbnailCss = () => `:host{--size:48px;--border-radius:0;border-radius:var(--border-radius);display:block;width:var(--size);height:var(--size)}::slotted(ion-img),::slotted(img){border-radius:var(--border-radius);width:100%;height:100%;object-fit:cover;overflow:hidden}`;

const Thumbnail = class {
    constructor(hostRef) {
        if (new.target === Thumbnail)
            index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'ea55000055f941b0c79561e8934be6242ec8e114', class: index.getIonMode(this) }, index.h("slot", { key: 'a4f934f442797f5c66a77e0ef8920fdd07c204f2' })));
    }
};
Thumbnail.style = thumbnailCss();

exports.ion_thumbnail = Thumbnail;
