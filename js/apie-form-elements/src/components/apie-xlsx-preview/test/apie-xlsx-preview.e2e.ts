import { newE2EPage } from '@stencil/core/testing';

describe('apie-xlsx-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-xlsx-preview></apie-xlsx-preview>');

    const element = await page.find('apie-xlsx-preview');
    expect(element).toHaveClass('hydrated');
  });
});
