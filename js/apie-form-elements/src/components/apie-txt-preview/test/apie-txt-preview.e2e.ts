import { newE2EPage } from '@stencil/core/testing';

describe('apie-txt-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-txt-preview></apie-txt-preview>');

    const element = await page.find('apie-txt-preview');
    expect(element).toHaveClass('hydrated');
  });
});
