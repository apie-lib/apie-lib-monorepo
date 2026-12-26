import { h } from "@stencil/core";
import { IonicFormRender } from "../../utils/IonicFormRender";
/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
export class ApieIonicChatAgent {
    constructor() {
        this.disabledMenus = [];
        this.releaseMenus = () => {
            this.disabledMenus.forEach((menu) => { menu.swipeGesture = true; });
            this.disabledMenus = [];
        };
        // dragging inside the chat (for example to select text) should not pull in the side menu.
        this.blockMenuSwipe = () => {
            this.releaseMenus();
            this.disabledMenus = Array.from(document.querySelectorAll('ion-menu')).filter((menu) => menu.swipeGesture);
            this.disabledMenus.forEach((menu) => { menu.swipeGesture = false; });
        };
    }
    connectedCallback() {
        this.el.addEventListener('pointerdown', this.blockMenuSwipe);
        this.el.addEventListener('touchstart', this.blockMenuSwipe, { passive: true });
        this.el.addEventListener('mousedown', this.blockMenuSwipe);
        ['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'mouseup'].forEach((name) => document.addEventListener(name, this.releaseMenus));
    }
    disconnectedCallback() {
        this.el.removeEventListener('pointerdown', this.blockMenuSwipe);
        this.el.removeEventListener('touchstart', this.blockMenuSwipe);
        this.el.removeEventListener('mousedown', this.blockMenuSwipe);
        ['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'mouseup'].forEach((name) => document.removeEventListener(name, this.releaseMenus));
        this.releaseMenus();
    }
    render() {
        const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
            acc[attr.name] = attr.value;
            return acc;
        }, {});
        return h("apie-chat-agent", Object.assign({}, attributes, { endpoint: this.endpoint, renderInfo: new IonicFormRender() }));
    }
    static get is() { return "apie-ionic-chat-agent"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-ionic-chat-agent.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-ionic-chat-agent.css"]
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
