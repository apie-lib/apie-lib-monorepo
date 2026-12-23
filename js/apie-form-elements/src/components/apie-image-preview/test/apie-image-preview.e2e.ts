import { newE2EPage } from '@stencil/core/testing';

describe('apie-image-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-image-preview></apie-image-preview>');

    const element = await page.find('apie-image-preview');
    expect(element).toHaveClass('hydrated');
  });
});
