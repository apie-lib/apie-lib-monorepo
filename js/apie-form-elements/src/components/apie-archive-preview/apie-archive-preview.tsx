import { Component, Host, h, Prop, Watch, State } from '@stencil/core';
import { ArchiveEntry, listArchiveEntries } from '../../utils/preview-utils';

@Component({
  tag: 'apie-archive-preview',
  styleUrl: 'apie-archive-preview.css',
  shadow: true,
})
export class ApieArchivePreview {
  @Prop() file: File | null = null;

  @Prop() errorText: string = 'Could not read this archive';

  @State() private entries: ArchiveEntry[] = [];

  @State() private failed: boolean = false;

  @Watch('file')
  onFileChange(newFile: File | null) {
    this.entries = [];
    this.failed = false;
    if (newFile === null) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file !== newFile) {
        return;
      }
      try {
        this.entries = listArchiveEntries(new Uint8Array(reader.result as ArrayBuffer));
      } catch (e) {
        this.failed = true;
      }
    };
    reader.readAsArrayBuffer(newFile);
  }

  componentWillLoad() {
    this.onFileChange(this.file);
  }

  render() {
    return (
      <Host>
        {this.failed && <p class="error">{this.errorText}</p>}
        {this.entries.length > 0 && (
          <ul>
            {this.entries.map((entry) => (
              <li>
                <ion-icon name={entry.isDirectory ? 'folder-outline' : 'document-outline'}></ion-icon> {entry.name}
              </li>
            ))}
          </ul>
        )}
      </Host>
    );
  }
}
