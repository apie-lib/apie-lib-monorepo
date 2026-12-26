import { r as registerInstance, h, d as getElement } from './index-DbNvqFqw.js';
import { I as IonicFormRender } from './IonicFormRender-BnjZo3Oe.js';
import './FormDefinition-y6-YhZJS.js';
import './FallbackRenderInfo-dVaw1jU0.js';

const apieIonicChatAgentCss = () => `apie-ionic-chat-agent{position:fixed;right:16px;bottom:16px;z-index:10000;display:block}`;

const ApieIonicChatAgent = class {
    constructor(hostRef) {
        if (new.target === ApieIonicChatAgent)
            registerInstance(this, hostRef);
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
    get el() { return getElement(this); }
};
ApieIonicChatAgent.style = apieIonicChatAgentCss();

export { ApieIonicChatAgent as apie_ionic_chat_agent };
