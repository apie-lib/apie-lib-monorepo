import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

@Component({
  tag: 'apie-audio-preview',
  styleUrl: 'apie-audio-preview.css',
  shadow: true,
})
export class ApieAudioPreview {
  @Prop() file: File|null = null;

  @State() objectUrl: string | null = null;

  @Watch('file')
  public onFileChange(newFile: File | null)
  {
    this.revokeUrl();
    if (newFile) {
      this.objectUrl = URL.createObjectURL(newFile);
    }
  }

  public componentWillLoad() {
    this.onFileChange(this.file);
  }

  public disconnectedCallback() {
    this.revokeUrl();
  }

  private revokeUrl() {
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
  }

  render() {
    return (
      <Host>
        {this.objectUrl && <audio controls controlsList="nodownload" src={this.objectUrl}></audio>}
      </Host>
    );
  }
}
