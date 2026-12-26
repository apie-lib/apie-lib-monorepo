import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

@Component({
  tag: 'apie-markdown-preview',
  styleUrl: 'apie-markdown-preview.css',
  shadow: true,
})
export class ApieMarkdownPreview {
  @Prop() file: File | null = null;

  @State() private markdown: string = '';

  @Watch('file')
  onFileChange(newFile: File | null) {
    if (newFile === null) {
      this.markdown = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file === newFile) {
        this.markdown = reader.result as string;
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
        <apie-markdown-render markdown={this.markdown}></apie-markdown-render>
      </Host>
    );
  }
}
