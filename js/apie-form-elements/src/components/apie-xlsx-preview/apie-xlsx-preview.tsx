import { Component, Host, h, Prop, Watch } from '@stencil/core';
import xlsxViewer from 'xlsx-viewer'

@Component({
  tag: 'apie-xlsx-preview',
  styleUrl: '../../../node_modules/xlsx-viewer/lib/index.css',
  shadow: true,
})
export class ApieXlsxPreview {
  private container: HTMLElement;

  @Prop() file: File|null = null;

  @Watch('file')
  onFileChange(newFile: File|null) {
    if (newFile === null) {
      this.container.innerHTML = '';
      return;
    }
    xlsxViewer.renderXlsx(newFile, this.container);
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
