import { newSpecPage } from '@stencil/core/testing';
import { ApieFilePreview } from '../apie-file-preview';

const fakeFile = (name: string, type: string) => ({ name, type } as File);

describe('apie-file-preview', () => {
  it('shows the no file text', async () => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview no-file-text="Nothing here"></apie-file-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('.empty').textContent).toBe('Nothing here');
    expect(page.root.shadowRoot.querySelector('button')).toBeNull();
  });

  const cases: Array<[string, string, string]> = [
    ['a.txt', 'text/plain', 'apie-txt-preview'],
    ['a.csv', 'text/csv', 'apie-txt-preview'],
    ['a.md', 'text/markdown', 'apie-markdown-preview'],
    ['a.ts', 'video/mp2t', 'apie-code-preview'],
    ['a.json', 'application/json', 'apie-json-preview'],
    ['a.svg', 'image/svg+xml', 'apie-image-preview'],
    ['a.png', 'image/png', 'apie-image-preview'],
    ['a.mid', 'audio/midi', 'apie-midi-preview'],
    ['a.midi', '', 'apie-midi-preview'],
    ['a.mp3', 'audio/mpeg', 'apie-audio-preview'],
    ['a.zip', 'application/zip', 'apie-archive-preview'],
    ['a.tar.gz', 'application/gzip', 'apie-archive-preview'],
    ['a.tar', 'application/x-tar', 'apie-archive-preview'],
    ['a.3ds', 'application/x-3ds', 'apie-3ds-preview'],
    ['a.pdf', 'application/pdf', 'apie-pdf-preview'],
  ];

  it.each(cases)('previews %s (%s) with %s', async (name, type, tag) => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview></apie-file-preview>`,
    });
    page.root.file = fakeFile(name, type);
    await page.waitForChanges();
    const shadow = page.root.shadowRoot;
    expect(shadow.querySelector('.file-name').textContent).toBe(name);
    shadow.querySelector('button').click();
    await page.waitForChanges();
    expect(shadow.querySelector(`.preview ${tag}`)).not.toBeNull();
  });

  it('offers no preview for unknown formats', async () => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview></apie-file-preview>`,
    });
    page.root.file = fakeFile('a.bin', 'application/octet-stream');
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('button')).toBeNull();
  });

  it('has no upload button or drop handling by default', async () => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview></apie-file-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('.secondary')).toBeNull();
    const drop = new Event('drop', { cancelable: true });
    (drop as any).dataTransfer = { files: [fakeFile('a.txt', 'text/plain')] };
    page.root.shadowRoot.querySelector('.block').dispatchEvent(drop);
    await page.waitForChanges();
    expect(page.root.file).toBeNull();
  });

  it('replaces the file on drop when uploadable', async () => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview uploadable></apie-file-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('.secondary')).not.toBeNull();
    const changed = jest.fn();
    page.root.addEventListener('fileChange', changed);
    const dropped = fakeFile('dropped.txt', 'text/plain');
    const drop = new Event('drop', { cancelable: true });
    (drop as any).dataTransfer = { files: [dropped] };
    page.root.shadowRoot.querySelector('.block').dispatchEvent(drop);
    await page.waitForChanges();
    expect(page.root.file).toBe(dropped);
    expect(changed).toHaveBeenCalledTimes(1);
    expect(page.root.shadowRoot.querySelector('.file-name').textContent).toBe('dropped.txt');
  });

  it('shows a compact replace button and a remove button once a file is set', async () => {
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview uploadable></apie-file-preview>`,
    });
    const shadow = page.root.shadowRoot;
    expect(shadow.querySelector('button.secondary')).not.toBeNull();
    expect(shadow.querySelector('button[aria-label="Remove file"]')).toBeNull();

    page.root.file = fakeFile('a.txt', 'text/plain');
    await page.waitForChanges();
    expect(shadow.querySelector('button.secondary')).toBeNull();
    expect(shadow.querySelector('button[aria-label="Replace file"]')).not.toBeNull();

    const changed = jest.fn();
    page.root.addEventListener('fileChange', changed);
    (shadow.querySelector('button[aria-label="Remove file"]') as HTMLElement).click();
    await page.waitForChanges();
    expect(page.root.file).toBeNull();
    expect(changed.mock.calls[0][0].detail).toBeNull();
    expect(shadow.querySelector('.empty')).not.toBeNull();
  });

  it('downloads the file from the link', async () => {
    (global as any).File = class { constructor(public parts: any[], public name: string, opts: any) { Object.assign(this, opts); } };
    (global as any).fetch = jest.fn().mockResolvedValue({
      ok: true,
      blob: async () => new Blob(['{}'], { type: 'application/json' }),
      headers: { get: () => null },
    });
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview link="http://localhost/files/data.json"></apie-file-preview>`,
    });
    await page.waitForChanges();
    expect((global as any).fetch).toHaveBeenCalledWith('http://localhost/files/data.json');
    expect(page.root.shadowRoot.querySelector('.file-name').textContent).toBe('data.json');
  });

  it('strips the charset from the content type of the downloaded file', async () => {
    (global as any).File = class { constructor(public parts: any[], public name: string, opts: any) { Object.assign(this, opts); } };
    (global as any).fetch = jest.fn().mockResolvedValue({
      ok: true,
      blob: async () => new Blob(['<p>hi</p>'], { type: 'text/html;charset=utf8' }),
      headers: { get: () => null },
    });
    const page = await newSpecPage({
      components: [ApieFilePreview],
      html: `<apie-file-preview link="http://localhost/files/page"></apie-file-preview>`,
    });
    await page.waitForChanges();
    expect(page.rootInstance.file.type).toBe('text/html');
  });
});
