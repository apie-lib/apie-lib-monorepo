import { newSpecPage } from '@stencil/core/testing';
import { ApiePdfPreview } from '../apie-pdf-preview';

describe('apie-pdf-preview', () => {
  it('renders nothing without a file', async () => {
    const page = await newSpecPage({
      components: [ApiePdfPreview],
      html: `<apie-pdf-preview></apie-pdf-preview>`,
    });
    expect(page.root.querySelector('canvas')).toBeNull();
  });
});
