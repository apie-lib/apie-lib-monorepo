import { Component, Host, h, Prop, Watch, State } from '@stencil/core';
import hljs from 'highlight.js/lib/common';
import { getCodeLanguage, splitHighlightedLines } from '../../utils/preview-utils';

@Component({
  tag: 'apie-code-preview',
  styleUrl: 'apie-code-preview.css',
  shadow: true,
})
export class ApieCodePreview {
  @Prop() file: File | null = null;

  @State() private lines: string[] = [];

  @Watch('file')
  onFileChange(newFile: File | null) {
    if (newFile === null) {
      this.lines = [];
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file !== newFile) {
        return;
      }
      const language = getCodeLanguage(newFile);
      const code = reader.result as string;
      const html = language
        ? hljs.highlight(code, { language, ignoreIllegals: true }).value
        : hljs.highlightAuto(code).value;
      this.lines = splitHighlightedLines(html);
    };
    reader.readAsText(newFile);
  }

  componentWillLoad() {
    this.onFileChange(this.file);
  }

  render() {
    return (
      <Host>
        <pre class="hljs">
          <table>
            <tbody>
              {this.lines.map((line, index) => (
                <tr>
                  <td class="line-number">{index + 1}</td>
                  <td class="line" innerHTML={line || ' '}></td>
                </tr>
              ))}
            </tbody>
          </table>
        </pre>
      </Host>
    );
  }
}
