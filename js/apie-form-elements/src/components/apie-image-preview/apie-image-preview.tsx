import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

@Component({
  tag: 'apie-image-preview',
  styleUrl: 'apie-image-preview.css',
  shadow: true,
})
export class ApieImagePreview {
  @Prop() file: File|null = null;

  @State() base64Url: string | null = null;

  @Watch('file')
  public onFileChange(newFile: File | null)
  {
    if (!newFile) {
      this.base64Url = null;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file === newFile) {
        this.base64Url = reader.result as string;
      }
    };
    reader.readAsDataURL(newFile);
  }

  public componentWillLoad() {
    this.onFileChange(this.file);
  }
  render() {
    return (
      <Host>
        {this.base64Url && <img src={this.base64Url} alt="" role="presentation" /> }
      </Host>
    );
  }
}
