import { newSpecPage } from '@stencil/core/testing';
import { ApieMidiPreview } from '../apie-midi-preview';

describe('apie-midi-preview', () => {
  it('renders a disabled player without a file', async () => {
    const page = await newSpecPage({
      components: [ApieMidiPreview],
      html: `<apie-midi-preview></apie-midi-preview>`,
    });
    const shadow = page.root.shadowRoot;
    expect(shadow.querySelector('button').hasAttribute('disabled')).toBe(true);
    expect(shadow.querySelector('.time').textContent.replace(/\s+/g, ' ').trim()).toBe('0:00 / 0:00');
    expect(shadow.querySelector('.error')).toBeNull();
  });
});
