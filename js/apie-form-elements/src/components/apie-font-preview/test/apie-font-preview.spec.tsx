import { newSpecPage } from '@stencil/core/testing';
import { ApieFontPreview } from '../apie-font-preview';

describe('apie-font-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieFontPreview],
      html: `<apie-font-preview></apie-font-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-font-preview>
        <mock:shadow-root>
        </mock:shadow-root>
      </apie-font-preview>
    `);
  });
});
