import { newE2EPage } from '@stencil/core/testing';

describe('apie-json-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-json-preview></apie-json-preview>');

    const element = await page.find('apie-json-preview');
    expect(element).toHaveClass('hydrated');
  });
});
