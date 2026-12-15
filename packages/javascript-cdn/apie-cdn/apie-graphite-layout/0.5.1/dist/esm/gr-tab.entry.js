import { r as registerInstance, c as createEvent, h, H as Host, a as getElement } from './index-BWp6xnIq.js';

const tabCss = () => `:host{display:inline-block;--color:var(--gr-color-dark);--color-focused:var(--gr-color-primary-contrast);--color-disabled:var(--gr-color-medium);display:inline-flex;align-items:center;font-family:var(--gr-font-family);font-size:var(--gr-font-size-medium);font-weight:var(--gr-font-weight-normal);color:var(--color);padding:var(--gr-spacing-x-small) var(--gr-spacing-medium);white-space:nowrap;user-select:none;cursor:pointer;transition:500ms box-shadow, 500ms color}:host:hover:not(.tab-disabled){color:var(--color-disabled)}:host(.tab-focused:not(.tab-disabled)){outline:none}:host(.tab-active:not(.tab-disabled)){color:var(--gr-color-primary)}:host(.tab-disabled){opacity:0.5;cursor:not-allowed}`;

const Tab = class {
    constructor(hostRef) {
        if (new.target === Tab)
            registerInstance(this, hostRef);
        this.grFocus = createEvent(this, "gr-focus");
        this.grBlur = createEvent(this, "gr-blur");
        this.hasFocus = false;
        this.panel = '';
        this.active = false;
        this.disabled = false;
    }
    connectedCallback() {
        this.onBlur = this.onBlur.bind(this);
        this.onFocus = this.onFocus.bind(this);
    }
    /** Sets focus on the tab. */
    async setFocus() {
        this.el.focus();
    }
    /** Removes focus from the tab. */
    async removeFocus() {
        this.el.blur();
    }
    onBlur() {
        this.hasFocus = false;
        this.grBlur.emit();
    }
    onFocus() {
        this.hasFocus = true;
        this.grFocus.emit();
    }
    render() {
        const { active, disabled } = this;
        return (h(Host, { class: {
                tab: true,
                'tab-active': active,
                'tab-disabled': disabled,
                'tab-focused': this.hasFocus,
            }, role: "tab", "aria-disabled": disabled ? 'true' : 'false', "aria-selected": active ? 'true' : 'false', tabIndex: disabled || !active ? 0 : null, onFocus: this.onFocus, onBlur: this.onBlur, slot: "nav" }, h("slot", null)));
    }
    get el() { return getElement(this); }
};
Tab.style = tabCss();

export { Tab as gr_tab };
