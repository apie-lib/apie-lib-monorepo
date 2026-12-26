import { Component, Element, Prop, h } from '@stencil/core';
import { UglyFormRender } from '../../utils/UglyFormRender';

/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
@Component({
  tag: 'apie-ugly-chat-agent',
  styleUrl: 'apie-ugly-chat-agent.css',
  shadow: false,
})
export class ApieUglyChatAgent {
  @Element() el: HTMLElement;

  @Prop() endpoint!: string;

  render() {
    const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
      acc[attr.name] = attr.value;
      return acc;
    }, {});

    return <apie-chat-agent {...attributes} endpoint={this.endpoint} renderInfo={new UglyFormRender()}></apie-chat-agent>;
  }
}
