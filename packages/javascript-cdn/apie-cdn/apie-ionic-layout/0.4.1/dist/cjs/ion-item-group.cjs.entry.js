'use strict';

var index = require('./index-C12yz2Jc.js');

const itemGroupIosCss = () => `ion-item-group{display:block}`;

const itemGroupMdCss = () => `ion-item-group{display:block}`;

const ItemGroup = class {
    constructor(hostRef) {
        if (new.target === ItemGroup)
            index.registerInstance(this, hostRef);
    }
    render() {
        const mode = index.getIonMode(this);
        return (index.h(index.Host, { key: '24ff047b7c45f963f0dad072c65d38a230c2bc97', role: "group", class: {
                [mode]: true,
                // Used internally for styling
                [`item-group-${mode}`]: true,
                item: true,
            } }));
    }
};
ItemGroup.style = {
    ios: itemGroupIosCss(),
    md: itemGroupMdCss()
};

exports.ion_item_group = ItemGroup;
