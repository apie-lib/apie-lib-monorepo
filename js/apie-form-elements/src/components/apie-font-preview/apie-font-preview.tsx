import { Component, Host, h, Prop, State, Watch } from '@stencil/core';

let fontCounter = 0;

@Component({
  tag: 'apie-font-preview',
  styleUrl: 'apie-font-preview.css',
  shadow: true,
})
export class ApieFontPreview {
  @Prop() file: File | null = null;

  /** Text shown in the editable sample. */
  @Prop({ mutable: true }) sampleText: string = 'The quick brown fox jumps over the lazy dog';

  @Prop() errorText: string = 'Could not load font';

  @State() fontFamily: string | null = null;

  @State() failed: boolean = false;

  private loadedFont: FontFace | null = null;

  @Watch('file')
  public async onFileChange(newFile: File | null) {
    this.unloadFont();
    this.failed = false;
    if (!newFile) {
      return;
    }
    try {
      const buffer = await newFile.arrayBuffer();
      const family = `apie-font-preview-${++fontCounter}`;
      const font = new FontFace(family, buffer);
      await font.load();
      if (this.file !== newFile) {
        return;
      }
      (document.fonts as any).add(font);
      this.loadedFont = font;
      this.fontFamily = family;
    } catch (e) {
      if (this.file === newFile) {
        this.failed = true;
      }
    }
  }

  public componentWillLoad() {
    return this.onFileChange(this.file);
  }

  public disconnectedCallback() {
    this.unloadFont();
  }

  private unloadFont() {
    if (this.loadedFont) {
      (document.fonts as any).delete(this.loadedFont);
      this.loadedFont = null;
    }
    this.fontFamily = null;
  }

  render() {
    if (this.failed) {
      return <Host><div class="error">{this.errorText}</div></Host>;
    }
    if (!this.fontFamily) {
      return <Host></Host>;
    }
    const style = { fontFamily: `"${this.fontFamily}"` };
    return (
      <Host>
        <div
          class="sample"
          style={style}
          contentEditable={true}
          spellcheck={false}
          onInput={(e) => this.sampleText = (e.target as HTMLElement).textContent || ''}
        >{this.sampleText}</div>
        <div class="glyphs" style={style}>
          <div>ABCDEFGHIJKLMNOPQRSTUVWXYZ</div>
          <div>abcdefghijklmnopqrstuvwxyz</div>
          <div>0123456789 !?&amp;@#$%.,;:()</div>
        </div>
        <div class="sizes" style={style}>
          {[12, 18, 24, 36, 48].map((size) => <div style={{ fontSize: `${size}px` }}>{size}px {this.sampleText}</div>)}
        </div>
      </Host>
    );
  }
}
