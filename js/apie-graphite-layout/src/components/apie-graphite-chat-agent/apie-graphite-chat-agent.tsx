import { Component, Element, Prop, h } from '@stencil/core';
import { GraphiteFormRender } from '../../utils/GraphiteFormRender';

/**
 * Renders the apie-chat-agent of apie-form-elements with the look of this layout.
 */
@Component({
  tag: 'apie-graphite-chat-agent',
  styleUrl: 'apie-graphite-chat-agent.css',
  shadow: false,
})
export class ApieGraphiteChatAgent {
  @Element() el: HTMLElement;

  @Prop() endpoint!: string;

  render() {
    const attributes = Array.from(this.el.attributes).reduce((acc, attr) => {
      acc[attr.name] = attr.value;
      return acc;
    }, {});

    return <apie-chat-agent {...attributes} endpoint={this.endpoint} renderInfo={new GraphiteFormRender()}></apie-chat-agent>;
  }
}
