import { h } from "@stencil/core";
import { UglyFormRender } from "../../utils/UglyFormRender";
/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
export class ApieUglyChatAgent {
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new UglyFormRender() }));
    }
    static get is() { return "apie-ugly-chat-agent"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-ugly-chat-agent.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-ugly-chat-agent.css"]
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
