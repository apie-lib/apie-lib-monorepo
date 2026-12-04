import { Component, Host, h, Prop, Watch, State } from '@stencil/core';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

@Component({
  tag: 'apie-markdown-preview',
  styleUrl: 'apie-markdown-preview.css',
  shadow: true,
})
export class ApieMarkdownPreview {
  @Prop() file: File | null = null;

  @State() private html: string = '';

  @Watch('file')
  onFileChange(newFile: File | null) {
    if (newFile === null) {
      this.html = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file === newFile) {
        this.html = DOMPurify.sanitize(marked.parse(reader.result as string, { async: false }) as string);
      }
    };
    reader.readAsText(newFile);
  }

  componentWillLoad() {
    this.onFileChange(this.file);
  }

  render() {
    return (
      <Host>
        <div class="markdown" innerHTML={this.html}></div>
      </Host>
    );
  }
}
