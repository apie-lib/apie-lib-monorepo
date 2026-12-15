import { Component, Host, h, Prop, Watch } from '@stencil/core';
import * as docx from 'docx-preview';

@Component({
  tag: 'apie-docx-preview',
  styleUrl: 'apie-docx-preview.css',
  shadow: true,
})
export class ApieDocxPreview {
  private container: HTMLElement;

  @Prop() file: File|null = null;

  @Watch('file')
  onFileChange(newFile: File|null) {
    if (newFile === null) {
      this.container.innerHTML = '';
      return;
    }
    docx.renderAsync(newFile, this.container);
  }

  componentWillLoad() {
    Promise.resolve().then(() => {
      if (this.container) {
        this.onFileChange(this.file)
      }
    })
  }
  render() {
    return (
      <Host>
        <div ref={ el => this.container = el }></div>
      </Host>
    );
  }
}
