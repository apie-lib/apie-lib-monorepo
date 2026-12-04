import { newE2EPage } from '@stencil/core/testing';

describe('apie-docx-preview', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<apie-docx-preview></apie-docx-preview>');

    const element = await page.find('apie-docx-preview');
    expect(element).toHaveClass('hydrated');
  });
});
