import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

@Component({
  tag: 'apie-txt-preview',
  styleUrl: 'apie-txt-preview.css',
  shadow: true,
})
export class ApieTxtPreview {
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
      this.contents = fileReader.result as string;
    };
    fileReader.readAsText(newFile);
  }

  componentWillLoad() {
      this.onFileChange(this.file)
  }

  render() {
    return (
      <Host>
        <pre>{ this.contents }</pre>
      </Host>
    );
  }
}
