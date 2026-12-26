import { r as registerInstance, h, a as getElement } from './index-BWp6xnIq.js';
import { G as GraphiteFormRender } from './GraphiteFormRender-cXWet35J.js';
import './FormDefinition-Blj75P7h.js';
import './FallbackRenderInfo-BLIs1H9-.js';

const apieGraphiteChatAgentCss = () => `apie-graphite-chat-agent{position:fixed;right:16px;bottom:16px;z-index:10000;display:block}`;

const ApieGraphiteChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieGraphiteChatAgent)
            registerInstance(this, hostRef);
    }
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new GraphiteFormRender() }));
    }
    get el() { return getElement(this); }
};
ApieGraphiteChatAgent.style = apieGraphiteChatAgentCss();

export { ApieGraphiteChatAgent as apie_graphite_chat_agent };
