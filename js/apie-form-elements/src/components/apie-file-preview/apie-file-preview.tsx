import { Component, Event, EventEmitter, Host, Prop, State, Watch, h } from '@stencil/core';
import { getCodeLanguage, isArchiveFile } from '../../utils/preview-utils';

interface FileRender {
  isSupported(f: File): boolean;
  render(f: File): Element;
  icon: string;
}

const fileRenderers: Array<FileRender> = [
  // HTML files
  {
    isSupported(f: File): boolean {
      return f.type === 'text/html';
    },
    render(f: File): Element {
      return <apie-html-preview file={f}></apie-html-preview>;
    },
    icon: 'logo-html5'
  },
  // PDF files
  {
    isSupported(f: File): boolean {
      return f.type === 'application/pdf';
    },
    render(f: File): Element {
      return <apie-pdf-preview file={f}></apie-pdf-preview>;
    },
    icon: 'document-text-outline'
  },
  // TXT files
  {
    isSupported(f: File): boolean {
      return f.type === 'text/plain';
    },
    render(f: File): Element {
      return <apie-txt-preview file={f}></apie-txt-preview>;
    },
    icon: 'document-text-outline'
  },
  // JSON files
  {
    isSupported(f: File): boolean {
      return f.type === 'application/json';
    },
    render(f: File): Element {
      return <apie-json-preview file={f}></apie-json-preview>
    },
    icon: 'logo-nodejs'
  },
  // DOCX files
  {
    isSupported(f: File): boolean {
      return f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    },
    render(f: File): Element {
      return <apie-docx-preview file={f}></apie-docx-preview>;
    },
    icon: 'document-outline'
  },
  // Images, including svg which the source code renderer would otherwise pick up as xml
  {
    isSupported(f: File): boolean {
      return f.type.startsWith('image/');
    },
    render(f: File): Element {
      return <apie-image-preview file={f}></apie-image-preview>;
    },
    icon: 'image-outline'
  },
  // MIDI files; browsers can't play these with <audio>, so this must come before the audio renderer
  {
    isSupported(f: File): boolean {
      return /^audio\/(x-)?midi?$/.test(f.type) || /\.midi?$/i.test(f.name);
    },
    render(f: File): Element {
      return <apie-midi-preview file={f}></apie-midi-preview>;
    },
    icon: 'musical-notes-outline'
  },
  // Audio files
  {
    isSupported(f: File): boolean {
      return f.type.startsWith('audio/');
    },
    render(f: File): Element {
      return <apie-audio-preview file={f}></apie-audio-preview>;
    },
    icon: 'musical-notes-outline'
  },
  // Font files (ttf, otf, woff, woff2)
  {
    isSupported(f: File): boolean {
      return /^(font\/|application\/(x-)?font-)/.test(f.type) || /\.(ttf|otf|woff2?)$/i.test(f.name);
    },
    render(f: File): Element {
      return <apie-font-preview file={f}></apie-font-preview>;
    },
    icon: 'text-outline'
  },
  // 3D Studio models
  {
    isSupported(f: File): boolean {
      return /\.3ds$/i.test(f.name);
    },
    render(f: File): Element {
      return <apie-3ds-preview file={f}></apie-3ds-preview>;
    },
    icon: 'cube-outline'
  },
  // Archives: zip, tar and tar.gz
  {
    isSupported(f: File): boolean {
      return isArchiveFile(f);
    },
    render(f: File): Element {
      return <apie-archive-preview file={f}></apie-archive-preview>;
    },
    icon: 'archive-outline'
  },
  // Markdown files; must come before the source code renderer
  {
    isSupported(f: File): boolean {
      return f.type === 'text/markdown' || /\.(md|markdown)$/i.test(f.name);
    },
    render(f: File): Element {
      return <apie-markdown-preview file={f}></apie-markdown-preview>;
    },
    icon: 'logo-markdown'
  },
  // Source code files, detected by extension
  {
    isSupported(f: File): boolean {
      return getCodeLanguage(f) !== null;
    },
    render(f: File): Element {
      return <apie-code-preview file={f}></apie-code-preview>;
    },
    icon: 'code-slash-outline'
  },
  // XLSX files
  {
    isSupported(f: File): boolean {
      return f.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    },
    render(f: File): Element {
      return <apie-xlsx-preview file={f}></apie-xlsx-preview>;
    },
    icon: 'calculator_outline'
  },
  // Any other text/* file (csv, markdown, css, ...); must stay last as a fallback
  {
    isSupported(f: File): boolean {
      return f.type.startsWith('text/');
    },
    render(f: File): Element {
      return <apie-txt-preview file={f}></apie-txt-preview>;
    },
    icon: 'document-text-outline'
  }
];


@Component({
  tag: 'apie-file-preview',
  styleUrl: 'apie-file-preview.css',
  shadow: true,
})
export class ApieFilePreview {
  @Prop({ mutable: true }) file: File|null = null;

  /** Shows an upload button and allows dropping a file on the block to replace the file. */
  @Prop() uploadable: boolean = false;

  @Prop() uploadText: string = 'Upload file';

  @Prop() dropText: string = 'Drop file to replace';

  @Prop() replaceText: string = 'Replace file';

  @Prop() removeText: string = 'Remove file';

  /** Emitted when the user picks or drops a file, or removes it (null). */
  @Event() fileChange: EventEmitter<File | null>;

  @State() dragging: boolean = false;


  /** Optional URL of a file to download and preview. Ignored while a file is set. */
  @Prop() link: string | null = null;

  @Prop() loadingText: string = 'Loading file...';

  @Prop() loadErrorText: string = 'Could not load file';

  @State() loading: boolean = false;

  @State() loadFailed: boolean = false;

  @Prop() noFileText: string = 'No file selected';

  @Prop() previewText: string = 'Preview file';

  @Prop() hidePreviewText: string = 'Hide preview';

  @State() openPreview: boolean = false;

  @State() base64Url: string | null = null;

  @State() renderPreview: Function | null = null;

  @State() icon: string = 'document-outline';

  componentWillLoad() {
    if (this.file) {
      this.onFileChange(this.file);
    } else {
      return this.loadLink();
    }
  }

  @Watch('link')
  public onLinkChange() {
    if (!this.file) {
      return this.loadLink();
    }
  }

  private loadRequest = 0;

  private async loadLink() {
    const request = ++this.loadRequest;
    this.loadFailed = false;
    if (!this.link) {
      this.loading = false;
      return;
    }
    this.loading = true;
    try {
      const response = await fetch(this.link);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const blob = await response.blob();
      if (request !== this.loadRequest || this.file) {
        return;
      }
      const disposition = response.headers.get('Content-Disposition') || '';
      const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
      const path = new URL(this.link, document.baseURI).pathname;
      const name = match ? decodeURIComponent(match[1]) : (decodeURIComponent(path.split('/').pop() || '') || 'download');
      const type = blob.type || response.headers.get('Content-Type')?.split(';')[0] || '';
      this.file = new File([blob], name, { type });
      this.onFileChange(this.file);
    } catch (e) {
      if (request === this.loadRequest) {
        this.loadFailed = true;
      }
    } finally {
      if (request === this.loadRequest) {
        this.loading = false;
      }
    }
  }

  @Watch('file')
  public onFileChange(newFile: File | null)
  {
    this.icon = 'document-outline';
    this.renderPreview = null;
    if (newFile === null) {
      return;
    }
    fileRenderers.some((fileRender: FileRender) => {
      const supported = fileRender.isSupported(newFile);
      if (supported) {
        this.renderPreview = fileRender.render;
        this.icon = fileRender.icon;
      }
      return supported;
    })
    console.log(newFile?.type);
    if (this.file?.type) {
      Promise.resolve((window as any).ImageDecoder?.isTypeSupported(this.file?.type)).then((imageSupport) => {
        if (imageSupport) {
          this.renderPreview = this.renderWebImage;
          this.icon = 'image-outline';
        }
      })
    }
  }
  private renderWebImage()
  {
    return (<apie-image-preview file={this.file}></apie-image-preview>);
  }

  private fileInput?: HTMLInputElement;

  private selectFile(file: File | undefined) {
    if (file) {
      this.file = file;
      this.fileChange.emit(file);
    }
  }

  private removeFile() {
    this.loadRequest++;
    this.file = null;
    this.openPreview = false;
    this.fileChange.emit(null);
  }

  private onDragOver = (e: DragEvent) => {
    if (this.uploadable && e.dataTransfer?.types.includes('Files')) {
      e.preventDefault();
      this.dragging = true;
    }
  };

  private onDragLeave = (e: DragEvent) => {
    // dragleave also fires when entering child elements
    if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
      this.dragging = false;
    }
  };

  private onDrop = (e: DragEvent) => {
    if (!this.uploadable) {
      return;
    }
    e.preventDefault();
    this.dragging = false;
    this.selectFile(e.dataTransfer?.files[0]);
  };

  render() {
    return (
      <Host>
        <div
          class={{ block: true, dragging: this.dragging }}
          onDragOver={this.onDragOver}
          onDragLeave={this.onDragLeave}
          onDrop={this.onDrop}
        >
          {this.dragging && <div class="drop-overlay">{this.dropText}</div>}
          <div class="content">
            { this.file && <div class="file">
              <span class="icon"><slot name="icon"><ion-icon name={this.icon}></ion-icon></slot></span>
              <span class="file-name">{ this.file.name }</span>
            </div>}
            { !this.file && <div class={{ empty: true, error: this.loadFailed }}>{ this.loading ? this.loadingText : this.loadFailed ? this.loadErrorText : this.noFileText }</div>}
            <div class="actions">
            { this.uploadable && <span>
              <input
                type="file"
                hidden
                ref={(el) => (this.fileInput = el)}
                onChange={(e) => {
                  const input = e.target as HTMLInputElement;
                  this.selectFile(input.files?.[0]);
                  input.value = '';
                }}
              />
              {this.file
                ? <button type="button" class="icon-button" title={this.replaceText} aria-label={this.replaceText} onClick={() => this.fileInput?.click()}>
                    <ion-icon name="cloud-upload-outline"></ion-icon>
                  </button>
                : <button type="button" class="secondary" onClick={() => this.fileInput?.click()}>
                    <ion-icon name="cloud-upload-outline"></ion-icon> {this.uploadText}
                  </button>}
            </span>}
            { this.renderPreview && <button type="button" onClick={() => this.openPreview = ! this.openPreview }>
              {this.openPreview ? this.hidePreviewText : this.previewText}
            </button>}
            { this.uploadable && this.file && <button type="button" class="icon-button" title={this.removeText} aria-label={this.removeText} onClick={() => this.removeFile()}>
              <ion-icon name="close-outline"></ion-icon>
            </button>}
            </div>
          </div>
          { this.openPreview && <div class="preview">
            { this.renderPreview && this.renderPreview(this.file) }
          </div>}
        </div>
      </Host>
    );
  }
}
