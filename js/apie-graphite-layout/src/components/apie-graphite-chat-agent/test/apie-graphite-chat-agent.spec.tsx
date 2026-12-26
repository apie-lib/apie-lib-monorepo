import { newSpecPage } from '@stencil/core/testing';
import { ApieGraphiteChatAgent } from '../apie-graphite-chat-agent';
import { GraphiteFormRender } from '../../../utils/GraphiteFormRender';

describe('apie-graphite-chat-agent', () => {
  it('renders apie-chat-agent with the layout render info', async () => {
    const page = await newSpecPage({
      components: [ApieGraphiteChatAgent],
      html: `<apie-graphite-chat-agent endpoint="/cms/_chat-agent"></apie-graphite-chat-agent>`,
    });
    const inner = page.root.querySelector('apie-chat-agent') as any;
    expect(inner).not.toBeNull();
    expect(inner.getAttribute('endpoint')).toBe('/cms/_chat-agent');
    expect(inner.renderInfo).toBeInstanceOf(GraphiteFormRender);
  });
});
