import { newSpecPage } from '@stencil/core/testing';
import { ApieMarkdownRender } from '../apie-markdown-render';

describe('apie-markdown-render', () => {
  it('renders markdown as html', async () => {
    const page = await newSpecPage({
      components: [ApieMarkdownRender],
      html: `<apie-markdown-render></apie-markdown-render>`,
    });
    page.root.markdown = '# Title\n\nSome **bold** text';
    await page.waitForChanges();
    const container = page.root.shadowRoot.querySelector('.markdown');
    expect(container.querySelector('h1').textContent).toBe('Title');
    expect(container.querySelector('strong').textContent).toBe('bold');
  });
});
