import { newSpecPage } from '@stencil/core/testing';
import { ApieCodePreview } from '../apie-code-preview';
import { getCodeLanguage, splitHighlightedLines } from '../../../utils/preview-utils';

describe('apie-code-preview', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [ApieCodePreview],
      html: `<apie-code-preview></apie-code-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('pre')).not.toBeNull();
  });

  it('detects language by extension', () => {
    expect(getCodeLanguage(({ name: 'a.ts' } as File))).toBe('ts');
    expect(getCodeLanguage(({ name: 'a.unknownext' } as File))).toBeNull();
    expect(getCodeLanguage(({ name: 'Makefile' } as File))).toBeNull();
  });

  it('splits highlighted html into balanced lines', () => {
    expect(splitHighlightedLines('a\n<span class="c">/* x\ny */</span>\nb\n')).toEqual([
      'a',
      '<span class="c">/* x</span>',
      '<span class="c">y */</span>',
      'b',
    ]);
  });
});
