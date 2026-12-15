import { newSpecPage } from '@stencil/core/testing';
import { ApieArchivePreview } from '../apie-archive-preview';
import { listArchiveEntries } from '../../../utils/preview-utils';
import { gzipSync, zipSync, strToU8 } from 'fflate';

function tarHeader(name: string, size: number, type = '0'): Uint8Array {
  const header = new Uint8Array(512);
  header.set(strToU8(name), 0);
  header.set(strToU8(size.toString(8).padStart(11, '0')), 124);
  header[156] = type.charCodeAt(0);
  return header;
}

function makeTar(): Uint8Array {
  const content = new Uint8Array(512);
  content.set(strToU8('hello'));
  const parts = [tarHeader('dir/', 0, '5'), tarHeader('dir/a.txt', 5), content, new Uint8Array(1024)];
  const tar = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let offset = 0;
  parts.forEach((p) => {
    tar.set(p, offset);
    offset += p.length;
  });
  return tar;
}

describe('apie-archive-preview', () => {
  it('renders nothing without a file', async () => {
    const page = await newSpecPage({
      components: [ApieArchivePreview],
      html: `<apie-archive-preview></apie-archive-preview>`,
    });
    expect(page.root.shadowRoot.querySelector('table')).toBeNull();
  });

  const expected = [{ name: 'dir/', size: 0, isDirectory: true }, { name: 'dir/a.txt', size: 5, isDirectory: false }];

  it('lists tar entries', () => {
    expect(listArchiveEntries(makeTar())).toEqual(expected);
  });

  it('lists tar.gz entries', () => {
    expect(listArchiveEntries(gzipSync(makeTar()))).toEqual(expected);
  });

  it('lists zip entries', () => {
    const zip = zipSync({ 'dir/a.txt': strToU8('hello') });
    expect(listArchiveEntries(zip)).toEqual([{ name: 'dir/a.txt', size: 5, isDirectory: false }]);
  });
});
