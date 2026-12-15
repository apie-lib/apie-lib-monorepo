import { newSpecPage } from '@stencil/core/testing';
import { ApieDocxPreview } from '../apie-docx-preview';

describe('apie-docx-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieDocxPreview],
      html: `<apie-docx-preview></apie-docx-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-docx-preview>
        <mock:shadow-root>
          <div></div>
        </mock:shadow-root>
      </apie-docx-preview>
    `);
  });
});
