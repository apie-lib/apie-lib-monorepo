'use strict';

var index = require('./index-CaPCHSBp.js');
var UglyFormRender = require('./UglyFormRender-kkwyWE4H.js');
require('./FallbackRenderInfo-C3pbVcKp.js');
require('./FormDefinition-DhPMeMHY.js');

const apieUglyChatAgentCss = () => `apie-ugly-chat-agent{position:fixed;right:16px;bottom:16px;z-index:10000;display:block}`;

const ApieUglyChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieUglyChatAgent)
            index.registerInstance(this, hostRef);
    }
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return index.h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new UglyFormRender.UglyFormRender() }));
    }
    get el() { return index.getElement(this); }
};
ApieUglyChatAgent.style = apieUglyChatAgentCss();

exports.apie_ugly_chat_agent = ApieUglyChatAgent;
