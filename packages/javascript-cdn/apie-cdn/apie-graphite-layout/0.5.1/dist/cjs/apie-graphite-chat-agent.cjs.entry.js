'use strict';

var index = require('./index-Br8lHLzc.js');
var GraphiteFormRender = require('./GraphiteFormRender-CwJ7lwb_.js');
require('./FormDefinition-CubW7Byw.js');
require('./FallbackRenderInfo-D94f5-D0.js');

const apieGraphiteChatAgentCss = () => `apie-graphite-chat-agent{position:fixed;right:16px;bottom:16px;z-index:10000;display:block}`;

const ApieGraphiteChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieGraphiteChatAgent)
            index.registerInstance(this, hostRef);
    }
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return index.h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new GraphiteFormRender.GraphiteFormRender() }));
    }
    get el() { return index.getElement(this); }
};
ApieGraphiteChatAgent.style = apieGraphiteChatAgentCss();

exports.apie_graphite_chat_agent = ApieGraphiteChatAgent;
