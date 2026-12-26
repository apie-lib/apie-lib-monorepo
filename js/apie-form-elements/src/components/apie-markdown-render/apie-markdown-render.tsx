import { Component, Host, h, Prop } from '@stencil/core';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

/**
 * Renders a markdown string as sanitized html.
 */
@Component({
  tag: 'apie-markdown-render',
  styleUrl: 'apie-markdown-render.css',
  shadow: true,
})
export class ApieMarkdownRender {
  /**
   * Markdown source to render.
   */
  @Prop() markdown: string = '';

  private toHtml(): string {
    return DOMPurify.sanitize(marked.parse(this.markdown ?? '', { async: false }) as string);
  }

  render() {
    return (
      <Host>
        <div class="markdown" innerHTML={this.toHtml()}></div>
      </Host>
    );
  }
}
