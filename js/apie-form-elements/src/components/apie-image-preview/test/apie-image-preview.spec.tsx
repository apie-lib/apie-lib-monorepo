import { newSpecPage } from '@stencil/core/testing';
import { ApieImagePreview } from '../apie-image-preview';

describe('apie-image-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieImagePreview],
      html: `<apie-image-preview></apie-image-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-image-preview>
        <mock:shadow-root>
        </mock:shadow-root>
      </apie-image-preview>
    `);
  });
});
