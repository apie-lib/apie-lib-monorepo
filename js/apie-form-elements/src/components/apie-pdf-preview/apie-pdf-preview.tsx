import { Component, Element, Host, h, Prop, Watch } from '@stencil/core';
import * as pdfjsLib from 'pdfjs-dist';
// @ts-ignore pdfjs-dist 4 ships the worker as an untyped ESM module
import * as pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs';
// pdfjs falls back to this in-page "fake worker" when it is set on globalThis
(globalThis as any).pdfjsWorker = pdfWorker;

@Component({
  tag: 'apie-pdf-preview',
  styleUrl: 'apie-pdf-preview.css',
  shadow: false,
  scoped: true
})
export class ApiePdfPreview {
  @Element() el: HTMLElement;

  @Prop() file: File|null = null;

  @Watch('file')
  onFileChange(newFile: File|null) {
    if (newFile === null) {
      // TODO clear canvas
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      var pdfData = new Uint8Array(reader.result as any);
      // Using DocumentInitParameters object to load binary data.
      var loadingTask = pdfjsLib.getDocument({data: pdfData});
      loadingTask.promise.then((pdf) => {
        console.log('PDF loaded');

        // Fetch the first page
        var pageNumber = 1;
        pdf.getPage(pageNumber).then((page) => {
          console.log('Page loaded');

          var scale = 1.5;
          var viewport = page.getViewport({scale: scale});

          // Prepare canvas using PDF page dimensions
          var canvas = this.el.querySelector('canvas');
          var context = canvas.getContext('2d');
          canvas.height = viewport.height;
          canvas.width = viewport.width;

          // Render PDF page into canvas context
          var renderContext = {
            canvasContext: context,
            viewport: viewport
          };
          var renderTask = page.render(renderContext);
          renderTask.promise.then(function () {
            console.log('Page rendered');
          });
        });
      }, function (reason) {
        // PDF loading error
        console.error(reason);
      });
    }

    reader.readAsArrayBuffer(newFile);
  }

  componentWillLoad()
  {
    this.onFileChange(this.file)
  }

  render() {
    if (!this.file) {
      return <Host></Host>
    }
    return (
      <Host>
        <canvas></canvas>
        <slot></slot>
      </Host>
    );
  }
}
