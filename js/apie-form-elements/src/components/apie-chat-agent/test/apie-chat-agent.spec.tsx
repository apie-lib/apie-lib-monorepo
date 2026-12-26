import { newSpecPage } from '@stencil/core/testing';
import { ApieChatAgent } from '../apie-chat-agent';
import { RenderInfo } from '../../../utils/RenderInfo';
import { h } from '@stencil/core';

describe('apie-chat-agent', () => {
  const create = async (html = '<apie-chat-agent endpoint="/cms/_chat-agent"></apie-chat-agent>') => {
    const page = await newSpecPage({ components: [ApieChatAgent], html });
    return page;
  };

  it('only renders the toggle until it is opened', async () => {
    const page = await create();
    const root = page.root.shadowRoot;
    expect(root.querySelector('form')).toBeNull();
    root.querySelector('button').click();
    await page.waitForChanges();
    expect(root.querySelector('form')).not.toBeNull();
  });

  it('posts the conversation and the page without cms prefix and shows the reply', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ json: async () => ({ reply: 'Hello there' }) });
    (global as any).fetch = fetchMock;
    const page = await create('<apie-chat-agent open endpoint="/cms/_chat-agent" page-url="types/resource/Foo/1" page-title="Foo"></apie-chat-agent>');
    const root = page.root.shadowRoot;
    const input = root.querySelector('input[type=text]') as HTMLInputElement;
    input.value = 'hi';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();
    root.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
    await page.waitForChanges();
    await page.waitForChanges();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('/cms/_chat-agent');
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      messages: [{ role: 'user', content: 'hi' }],
      page: { url: 'types/resource/Foo/1', title: 'Foo' },
    });
    expect(root.querySelector('apie-markdown-render').getAttribute('markdown')).toBe('Hello there');
  });

  it('emits chatAgentChanged only when the server reports changed data', async () => {
    const fetchMock = jest.fn()
      .mockResolvedValueOnce({ json: async () => ({ reply: 'just reading', refresh: false }) })
      .mockResolvedValueOnce({ json: async () => ({ reply: 'created', refresh: true }) });
    (global as any).fetch = fetchMock;
    const page = await create('<apie-chat-agent open endpoint="/cms/_chat-agent"></apie-chat-agent>');
    const changed = jest.fn();
    page.body.addEventListener('chatAgentChanged', changed);
    const root = page.root.shadowRoot;
    for (const text of ['list', 'create']) {
      const input = root.querySelector('input[type=text]') as HTMLInputElement;
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await page.waitForChanges();
      root.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
      await page.waitForChanges();
      await page.waitForChanges();
    }
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it('does not send errors back to the server', async () => {
    const fetchMock = jest.fn()
      .mockResolvedValueOnce({ json: async () => ({ error: 'broken' }) })
      .mockResolvedValueOnce({ json: async () => ({ reply: 'ok' }) });
    (global as any).fetch = fetchMock;
    const page = await create('<apie-chat-agent open endpoint="/_chat-agent" page-url="x"></apie-chat-agent>');
    const root = page.root.shadowRoot;
    const submit = async (text: string) => {
      const input = root.querySelector('input[type=text]') as HTMLInputElement;
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await page.waitForChanges();
      root.querySelector('form').dispatchEvent(new Event('submit', { cancelable: true }));
      await page.waitForChanges();
      await page.waitForChanges();
    };
    await submit('one');
    expect(root.textContent).toContain('broken');
    await submit('two');
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).messages).toEqual([
      { role: 'user', content: 'one' },
      { role: 'user', content: 'two' },
    ]);
  });

  it('uses the custom render info for the dynamic parts', async () => {
    class CustomRenderInfo extends RenderInfo {
      public renderChatToggle() { return <a class="custom-toggle">custom</a>; }
    }
    const page = await create();
    page.root.renderInfo = new CustomRenderInfo();
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.custom-toggle').textContent).toBe('custom');
  });
});
