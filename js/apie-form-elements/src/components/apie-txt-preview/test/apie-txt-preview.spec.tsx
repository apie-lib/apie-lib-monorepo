import { newSpecPage } from '@stencil/core/testing';
import { ApieTxtPreview } from '../apie-txt-preview';

describe('apie-txt-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieTxtPreview],
      html: `<apie-txt-preview></apie-txt-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-txt-preview>
        <mock:shadow-root>
          <pre></pre>
        </mock:shadow-root>
      </apie-txt-preview>
    `);
  });
});
