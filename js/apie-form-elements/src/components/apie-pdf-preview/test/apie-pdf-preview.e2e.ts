import { newE2EPage } from '@stencil/core/testing';

describe('apie-pdf-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-pdf-preview></apie-pdf-preview>');

    const element = await page.find('apie-pdf-preview');
    expect(element).toHaveClass('hydrated');
  });
});
