import hljs from "highlight.js/lib/common";
import { gunzipSync, unzipSync } from "fflate";
export function getCodeLanguage(file) {
    var _a;
    const extension = (_a = file === null || file === void 0 ? void 0 : file.name.split('.').pop()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    if (!file || !extension || extension === file.name.toLowerCase()) {
        return null;
    }
    return hljs.getLanguage(extension) ? extension : null;
}
export function isArchiveFile(file) {
    return /\.(zip|tar|tar\.gz|tgz)$/i.test(file.name);
}
function readTarString(bytes, start, length) {
    let end = start;
    while (end < start + length && bytes[end] !== 0) {
        end++;
    }
    return new TextDecoder().decode(bytes.subarray(start, end));
}
export function listTarEntries(bytes) {
    const entries = [];
    let offset = 0;
    while (offset + 512 <= bytes.length) {
        if (bytes[offset] === 0) {
            break;
        }
        const size = parseInt(readTarString(bytes, offset + 124, 12).trim() || '0', 8);
        const type = String.fromCharCode(bytes[offset + 156] || 48);
        let name = readTarString(bytes, offset, 100);
        const prefix = readTarString(bytes, offset + 345, 155);
        if (prefix) {
            name = prefix + '/' + name;
        }
        // x/g are pax headers and L/K are GNU long name/link headers; they are not real entries
        if (!['x', 'g', 'L', 'K'].includes(type)) {
            entries.push({ name, size, isDirectory: type === '5' || name.endsWith('/') });
        }
        offset += 512 + Math.ceil(size / 512) * 512;
    }
    return entries;
}
export function listArchiveEntries(bytes) {
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
        const entries = [];
        // returning false skips decompression, so only the directory is read
        unzipSync(bytes, {
            filter: (info) => {
                entries.push({ name: info.name, size: info.originalSize, isDirectory: info.name.endsWith('/') });
                return false;
            },
        });
        return entries;
    }
    if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
        return listTarEntries(gunzipSync(bytes));
    }
    return listTarEntries(bytes);
}
// Splits highlight.js html into lines, closing and reopening spans that cross a line break
export function splitHighlightedLines(html) {
    const lines = [];
    const open = [];
    let current = '';
    let last = 0;
    const token = /<span[^>]*>|<\/span>|\n/g;
    let match;
    while ((match = token.exec(html)) !== null) {
        current += html.slice(last, match.index);
        last = token.lastIndex;
        if (match[0] === '\n') {
            lines.push(current + '</span>'.repeat(open.length));
            current = open.join('');
        }
        else if (match[0] === '</span>') {
            open.pop();
            current += match[0];
        }
        else {
            open.push(match[0]);
            current += match[0];
        }
    }
    lines.push(current + html.slice(last));
    if (lines.length > 1 && lines[lines.length - 1].replace(/<[^>]*>/g, '') === '') {
        lines.pop();
    }
    return lines;
}
