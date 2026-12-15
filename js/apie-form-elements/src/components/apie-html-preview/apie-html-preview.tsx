import { Component, Host, h, Prop, State, Watch } from '@stencil/core';

@Component({
  tag: 'apie-html-preview',
  styleUrl: 'apie-html-preview.css',
  shadow: true,
})
export class ApieHtmlPreview {
  @Prop() file: File | null = null;

  @State() private contents: string|null = null;

  @Watch('file')
  onFileChange(newFile: File|null) {
    if (newFile === null) {
      this.contents = null;
      return;
    }
    const fileReader = new FileReader()
    fileReader.onload = () => {
      console.log(fileReader.result);
      this.contents = fileReader.result as string;
    };
    fileReader.readAsDataURL(newFile);
  }

  componentWillLoad() {
    Promise.resolve().then(() => {
      this.onFileChange(this.file)
    });
  }

  render() {
    return (
      <Host>
        {this.contents && <iframe src={this.contents} sandbox="allow-scripts"></iframe>}
      </Host>
    );
  }
}
