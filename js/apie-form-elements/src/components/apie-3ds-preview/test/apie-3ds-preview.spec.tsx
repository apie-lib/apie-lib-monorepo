import { newSpecPage } from '@stencil/core/testing';
import { Apie3dsPreview } from '../apie-3ds-preview';

describe('apie-3ds-preview', () => {
  it('renders an empty viewer without a file', async () => {
    const page = await newSpecPage({
      components: [Apie3dsPreview],
      html: `<apie-3ds-preview></apie-3ds-preview>`,
    });
    const viewer = page.root.shadowRoot.querySelector('.viewer');
    expect(viewer).not.toBeNull();
    expect(viewer.children.length).toBe(0);
    expect(page.root.shadowRoot.querySelector('.error')).toBeNull();
  });
});
