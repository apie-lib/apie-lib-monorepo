import { r as registerInstance, a as getIonMode, h, H as Host } from './index-DbNvqFqw.js';

const itemGroupIosCss = () => `ion-item-group{display:block}`;

const itemGroupMdCss = () => `ion-item-group{display:block}`;

const ItemGroup = class {
    constructor(hostRef) {
        if (new.target === ItemGroup)
            registerInstance(this, hostRef);
    }
    render() {
        const mode = getIonMode(this);
        return (h(Host, { key: '24ff047b7c45f963f0dad072c65d38a230c2bc97', role: "group", class: {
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

export { ItemGroup as ion_item_group };
