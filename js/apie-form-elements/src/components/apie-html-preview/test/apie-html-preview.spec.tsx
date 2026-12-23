import { newSpecPage } from '@stencil/core/testing';
import { ApieHtmlPreview } from '../apie-html-preview';

describe('apie-html-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieHtmlPreview],
      html: `<apie-html-preview></apie-html-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-html-preview>
        <mock:shadow-root>
        </mock:shadow-root>
      </apie-html-preview>
    `);
  });
});
