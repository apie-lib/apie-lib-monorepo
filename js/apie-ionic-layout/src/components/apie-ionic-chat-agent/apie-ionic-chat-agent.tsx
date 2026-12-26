import { Component, Element, Prop, h } from '@stencil/core';
import { IonicFormRender } from '../../utils/IonicFormRender';

/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
@Component({
  tag: 'apie-ionic-chat-agent',
  styleUrl: 'apie-ionic-chat-agent.css',
  shadow: false,
})
export class ApieIonicChatAgent {
  @Element() el: HTMLElement;

  @Prop() endpoint!: string;

  private disabledMenus: HTMLIonMenuElement[] = [];

  private releaseMenus = () => {
    this.disabledMenus.forEach((menu) => { menu.swipeGesture = true; });
    this.disabledMenus = [];
  };

  // dragging inside the chat (for example to select text) should not pull in the side menu.
  private blockMenuSwipe = () => {
    this.releaseMenus();
    this.disabledMenus = Array.from(document.querySelectorAll('ion-menu')).filter((menu) => menu.swipeGesture);
    this.disabledMenus.forEach((menu) => { menu.swipeGesture = false; });
  };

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

    return <apie-chat-agent {...attributes} endpoint={this.endpoint} renderInfo={new IonicFormRender()}></apie-chat-agent>;
  }
}
