import { newSpecPage } from '@stencil/core/testing';
import { ApieXlsxPreview } from '../apie-xlsx-preview';

describe('apie-xlsx-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieXlsxPreview],
      html: `<apie-xlsx-preview></apie-xlsx-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-xlsx-preview>
        <mock:shadow-root>
          <div></div>
        </mock:shadow-root>
      </apie-xlsx-preview>
    `);
  });
});
