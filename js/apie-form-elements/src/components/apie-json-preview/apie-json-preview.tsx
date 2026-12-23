import { Component, Host, h, Prop, State, Watch } from '@stencil/core';
let loaded: boolean = false;
@Component({
  tag: 'apie-json-preview',
  styleUrl: 'apie-json-preview.css',
  shadow: true,
})
export class ApieJsonPreview {
  @Prop() file: File | null = null;

  @State() private contents: string|null = null;

  @State() private data: any = null;

  @Watch('file')
  onFileChange(newFile: File|null) {
    if (newFile === null) {
      this.contents = null;
      return;
    }
    const fileReader = new FileReader()
    fileReader.onload = () => {
      this.contents = fileReader.result as string;
      this.data = JSON.parse(this.contents);
    };
    fileReader.readAsText(newFile);
  }

  componentWillLoad() {
    if (!loaded) {
      loaded = true;
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/@alenaksu/json-viewer@2.0.0/dist/json-viewer.bundle.js';
      document.head.append(script);
    }

    this.onFileChange(this.file)
  }

  render() {
    return (
      <Host>
        <json-viewer data={this.data}></json-viewer>
      </Host>
    );
  }
}
