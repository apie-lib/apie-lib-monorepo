import { r as registerInstance, h, a as getElement } from './index-X-VOS9p3.js';
import { U as UglyFormRender } from './UglyFormRender-DFk51z8P.js';
import './FallbackRenderInfo-Bv6riBTD.js';
import './FormDefinition-C1uwFN1h.js';

const apieUglyChatAgentCss = () => `apie-ugly-chat-agent{position:fixed;right:16px;bottom:16px;z-index:10000;display:block}`;

const ApieUglyChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieUglyChatAgent)
            registerInstance(this, hostRef);
    }
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new UglyFormRender() }));
    }
    get el() { return getElement(this); }
};
ApieUglyChatAgent.style = apieUglyChatAgentCss();

export { ApieUglyChatAgent as apie_ugly_chat_agent };
