import { newE2EPage } from '@stencil/core/testing';

describe('apie-html-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-html-preview></apie-html-preview>');

    const element = await page.find('apie-html-preview');
    expect(element).toHaveClass('hydrated');
  });
});
