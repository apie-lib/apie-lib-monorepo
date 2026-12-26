import { newSpecPage } from '@stencil/core/testing';
import { ApieMarkdownPreview } from '../apie-markdown-preview';

describe('apie-markdown-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieMarkdownPreview],
      html: `<apie-markdown-preview></apie-markdown-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('apie-markdown-render')).not.toBeNull();
  });
});
