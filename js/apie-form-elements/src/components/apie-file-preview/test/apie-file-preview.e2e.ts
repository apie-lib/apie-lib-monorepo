import { newE2EPage } from '@stencil/core/testing';

describe('apie-file-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-file-preview></apie-file-preview>');

    const element = await page.find('apie-file-preview');
    expect(element).toHaveClass('hydrated');
  });
});
