import { newSpecPage } from '@stencil/core/testing';
import { ApieJsonPreview } from '../apie-json-preview';

describe('apie-json-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieJsonPreview],
      html: `<apie-json-preview></apie-json-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-json-preview>
        <mock:shadow-root>
          <json-viewer></json-viewer>
        </mock:shadow-root>
      </apie-json-preview>
    `);
  });
});
