import { newSpecPage } from '@stencil/core/testing';
import { ApieAudioPreview } from '../apie-audio-preview';

describe('apie-audio-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieAudioPreview],
      html: `<apie-audio-preview></apie-audio-preview>`,
    });
    expect(page.root).toEqualHtml(`
      <apie-audio-preview>
        <mock:shadow-root>
        </mock:shadow-root>
      </apie-audio-preview>
    `);
  });
});
