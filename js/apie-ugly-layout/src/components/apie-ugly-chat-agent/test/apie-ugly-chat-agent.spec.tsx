import { newSpecPage } from '@stencil/core/testing';
import { ApieUglyChatAgent } from '../apie-ugly-chat-agent';
import { UglyFormRender } from '../../../utils/UglyFormRender';

describe('apie-ugly-chat-agent', () => {
  it('renders apie-chat-agent with the layout render info', async () => {
    const page = await newSpecPage({
      components: [ApieUglyChatAgent],
      html: `<apie-ugly-chat-agent endpoint="/cms/_chat-agent"></apie-ugly-chat-agent>`,
    });
    const inner = page.root.querySelector('apie-chat-agent') as any;
    expect(inner).not.toBeNull();
    expect(inner.getAttribute('endpoint')).toBe('/cms/_chat-agent');
    expect(inner.renderInfo).toBeInstanceOf(UglyFormRender);
  });
});
