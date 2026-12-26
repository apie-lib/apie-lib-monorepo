import { newSpecPage } from '@stencil/core/testing';
import { ApieIonicChatAgent } from '../apie-ionic-chat-agent';
import { IonicFormRender } from '../../../utils/IonicFormRender';

describe('apie-ionic-chat-agent', () => {
  it('renders apie-chat-agent with the layout render info', async () => {
    const page = await newSpecPage({
      components: [ApieIonicChatAgent],
      html: `<apie-ionic-chat-agent endpoint="/cms/_chat-agent"></apie-ionic-chat-agent>`,
    });
    const inner = page.root.querySelector('apie-chat-agent') as any;
    expect(inner).not.toBeNull();
    expect(inner.getAttribute('endpoint')).toBe('/cms/_chat-agent');
    expect(inner.renderInfo).toBeInstanceOf(IonicFormRender);
  });
});
