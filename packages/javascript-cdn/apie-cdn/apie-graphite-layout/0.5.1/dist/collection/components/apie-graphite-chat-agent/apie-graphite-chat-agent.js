import { h } from "@stencil/core";
import { GraphiteFormRender } from "../../utils/GraphiteFormRender";
/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
export class ApieGraphiteChatAgent {
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new GraphiteFormRender() }));
    }
    static get is() { return "apie-graphite-chat-agent"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-graphite-chat-agent.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-graphite-chat-agent.css"]
        };
    }
    static get properties() {
        return {
            "endpoint": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": true,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "endpoint"
            }
        };
    }
    static get elementRef() { return "el"; }
}
