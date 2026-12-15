'use strict';

var index = require('./index-C12yz2Jc.js');
var previewUtils = require('./preview-utils-BkAekH_1.js');
require('./_commonjsHelpers-B83fTs8d.js');

const apieFilePreviewCss = () => `:host{display:block;position:relative;--apie-accent:#6366f1;--apie-accent-2:#8b5cf6;font-family:system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif}.block{box-sizing:border-box;width:100%;background:linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 10px 25px -10px rgba(30, 41, 59, 0.25), 0 2px 6px rgba(30, 41, 59, 0.06);position:relative;transition:box-shadow 0.2s ease, transform 0.2s ease}.block:hover{box-shadow:0 16px 32px -12px rgba(99, 102, 241, 0.35), 0 2px 6px rgba(30, 41, 59, 0.06)}.content{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 20px;min-height:72px}.file{display:flex;align-items:center;gap:14px;min-width:0;color:#1e293b;font-weight:600}.file-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.icon{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;font-size:24px;color:#fff;background:linear-gradient(135deg, var(--apie-accent), var(--apie-accent-2));box-shadow:0 4px 10px rgba(99, 102, 241, 0.4)}.empty{color:#94a3b8;font-style:italic}button{flex:none;cursor:pointer;border:0;border-radius:999px;padding:8px 18px;font:inherit;font-size:14px;font-weight:600;color:#fff;background:linear-gradient(135deg, var(--apie-accent), var(--apie-accent-2));box-shadow:0 4px 10px rgba(99, 102, 241, 0.35);transition:transform 0.15s ease, box-shadow 0.15s ease}button:hover{transform:translateY(-1px);box-shadow:0 6px 14px rgba(99, 102, 241, 0.45)}button:focus-visible{outline:3px solid rgba(99, 102, 241, 0.4);outline-offset:2px}.preview{position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:10;box-sizing:border-box;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 16px 32px -12px rgba(30, 41, 59, 0.35);max-height:300px;overflow:auto;contain:layout;padding:16px 20px;background:#fff}.actions{display:flex;flex:none;align-items:center;gap:8px}button.secondary{color:#4f46e5;background:#eef2ff;box-shadow:none}button.secondary:hover{background:#e0e7ff;box-shadow:none}.block.dragging{border-color:var(--apie-accent);border-style:dashed}.drop-overlay{position:absolute;inset:0;z-index:1;border-radius:inherit;display:grid;place-items:center;font-weight:600;color:#4f46e5;background:rgba(238, 242, 255, 0.92);pointer-events:none}button.icon-button{display:grid;place-items:center;width:34px;height:34px;padding:0;font-size:18px;color:#64748b;background:transparent;box-shadow:none}button.icon-button:hover{color:#4f46e5;background:#eef2ff;box-shadow:none}.empty.error{color:#dc2626;font-style:normal}`;

const fileRenderers = [
    // HTML files
    {
        isSupported(f) {
            return f.type === 'text/html';
        },
        render(f) {
            return index.h("apie-html-preview", { file: f });
        },
        icon: 'logo-html5'
    },
    // PDF files
    {
        isSupported(f) {
            return f.type === 'application/pdf';
        },
        render(f) {
            return index.h("apie-pdf-preview", { file: f });
        },
        icon: 'document-text-outline'
    },
    // TXT files
    {
        isSupported(f) {
            return f.type === 'text/plain';
        },
        render(f) {
            return index.h("apie-txt-preview", { file: f });
        },
        icon: 'document-text-outline'
    },
    // JSON files
    {
        isSupported(f) {
            return f.type === 'application/json';
        },
        render(f) {
            return index.h("apie-json-preview", { file: f });
        },
        icon: 'logo-nodejs'
    },
    // DOCX files
    {
        isSupported(f) {
            return f.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        },
        render(f) {
            return index.h("apie-docx-preview", { file: f });
        },
        icon: 'document-outline'
    },
    // Images, including svg which the source code renderer would otherwise pick up as xml
    {
        isSupported(f) {
            return f.type.startsWith('image/');
        },
        render(f) {
            return index.h("apie-image-preview", { file: f });
        },
        icon: 'image-outline'
    },
    // MIDI files; browsers can't play these with <audio>, so this must come before the audio renderer
    {
        isSupported(f) {
            return /^audio\/(x-)?midi?$/.test(f.type) || /\.midi?$/i.test(f.name);
        },
        render(f) {
            return index.h("apie-midi-preview", { file: f });
        },
        icon: 'musical-notes-outline'
    },
    // Audio files
    {
        isSupported(f) {
            return f.type.startsWith('audio/');
        },
        render(f) {
            return index.h("apie-audio-preview", { file: f });
        },
        icon: 'musical-notes-outline'
    },
    // Font files (ttf, otf, woff, woff2)
    {
        isSupported(f) {
            return /^(font\/|application\/(x-)?font-)/.test(f.type) || /\.(ttf|otf|woff2?)$/i.test(f.name);
        },
        render(f) {
            return index.h("apie-font-preview", { file: f });
        },
        icon: 'text-outline'
    },
    // 3D Studio models
    {
        isSupported(f) {
            return /\.3ds$/i.test(f.name);
        },
        render(f) {
            return index.h("apie-3ds-preview", { file: f });
        },
        icon: 'cube-outline'
    },
    // Archives: zip, tar and tar.gz
    {
        isSupported(f) {
            return previewUtils.isArchiveFile(f);
        },
        render(f) {
            return index.h("apie-archive-preview", { file: f });
        },
        icon: 'archive-outline'
    },
    // Markdown files; must come before the source code renderer
    {
        isSupported(f) {
            return f.type === 'text/markdown' || /\.(md|markdown)$/i.test(f.name);
        },
        render(f) {
            return index.h("apie-markdown-preview", { file: f });
        },
        icon: 'logo-markdown'
    },
    // Source code files, detected by extension
    {
        isSupported(f) {
            return previewUtils.getCodeLanguage(f) !== null;
        },
        render(f) {
            return index.h("apie-code-preview", { file: f });
        },
        icon: 'code-slash-outline'
    },
    // XLSX files
    {
        isSupported(f) {
            return f.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        },
        render(f) {
            return index.h("apie-xlsx-preview", { file: f });
        },
        icon: 'calculator_outline'
    },
    // Any other text/* file (csv, markdown, css, ...); must stay last as a fallback
    {
        isSupported(f) {
            return f.type.startsWith('text/');
        },
        render(f) {
            return index.h("apie-txt-preview", { file: f });
        },
        icon: 'document-text-outline'
    }
];
const ApieFilePreview = class {
    constructor(hostRef) {
        if (new.target === ApieFilePreview)
            index.registerInstance(this, hostRef);
        this.fileChange = index.createEvent(this, "fileChange", 7);
        this.file = null;
        /** Shows an upload button and allows dropping a file on the block to replace the file. */
        this.uploadable = false;
        this.uploadText = 'Upload file';
        this.dropText = 'Drop file to replace';
        this.replaceText = 'Replace file';
        this.removeText = 'Remove file';
        this.dragging = false;
        /** Optional URL of a file to download and preview. Ignored while a file is set. */
        this.link = null;
        this.loadingText = 'Loading file...';
        this.loadErrorText = 'Could not load file';
        this.loading = false;
        this.loadFailed = false;
        this.noFileText = 'No file selected';
        this.previewText = 'Preview file';
        this.hidePreviewText = 'Hide preview';
        this.openPreview = false;
        this.base64Url = null;
        this.renderPreview = null;
        this.icon = 'document-outline';
        this.loadRequest = 0;
        this.onDragOver = (e) => {
            var _a;
            if (this.uploadable && ((_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.types.includes('Files'))) {
                e.preventDefault();
                this.dragging = true;
            }
        };
        this.onDragLeave = (e) => {
            // dragleave also fires when entering child elements
            if (!e.currentTarget.contains(e.relatedTarget)) {
                this.dragging = false;
            }
        };
        this.onDrop = (e) => {
            var _a;
            if (!this.uploadable) {
                return;
            }
            e.preventDefault();
            this.dragging = false;
            this.selectFile((_a = e.dataTransfer) === null || _a === void 0 ? void 0 : _a.files[0]);
        };
    }
    componentWillLoad() {
        if (this.file) {
            this.onFileChange(this.file);
        }
        else {
            return this.loadLink();
        }
    }
    onLinkChange() {
        if (!this.file) {
            return this.loadLink();
        }
    }
    async loadLink() {
        var _a;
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
            const type = blob.type || ((_a = response.headers.get('Content-Type')) === null || _a === void 0 ? void 0 : _a.split(';')[0]) || '';
            this.file = new File([blob], name, { type });
            this.onFileChange(this.file);
        }
        catch (e) {
            if (request === this.loadRequest) {
                this.loadFailed = true;
            }
        }
        finally {
            if (request === this.loadRequest) {
                this.loading = false;
            }
        }
    }
    onFileChange(newFile) {
        var _a, _b, _c;
        this.icon = 'document-outline';
        this.renderPreview = null;
        if (newFile === null) {
            return;
        }
        fileRenderers.some((fileRender) => {
            const supported = fileRender.isSupported(newFile);
            if (supported) {
                this.renderPreview = fileRender.render;
                this.icon = fileRender.icon;
            }
            return supported;
        });
        console.log(newFile === null || newFile === void 0 ? void 0 : newFile.type);
        if ((_a = this.file) === null || _a === void 0 ? void 0 : _a.type) {
            Promise.resolve((_b = window.ImageDecoder) === null || _b === void 0 ? void 0 : _b.isTypeSupported((_c = this.file) === null || _c === void 0 ? void 0 : _c.type)).then((imageSupport) => {
                if (imageSupport) {
                    this.renderPreview = this.renderWebImage;
                    this.icon = 'image-outline';
                }
            });
        }
    }
    renderWebImage() {
        return (index.h("apie-image-preview", { file: this.file }));
    }
    selectFile(file) {
        if (file) {
            this.file = file;
            this.fileChange.emit(file);
        }
    }
    removeFile() {
        this.loadRequest++;
        this.file = null;
        this.openPreview = false;
        this.fileChange.emit(null);
    }
    render() {
        return (index.h(index.Host, { key: '4bdac305c828006d1da4a48dda8f7e1d5d6503f0' }, index.h("div", { key: '68b90d88702e1adbfb090f70a1c7f9fcd35a7ae5', class: { block: true, dragging: this.dragging }, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, this.dragging && index.h("div", { key: '2bc180ded3c6f0e34f44cb541524e0ef242ab62c', class: "drop-overlay" }, this.dropText), index.h("div", { key: '230eec3e42942854ad6a2a15211b43222bfecd8c', class: "content" }, this.file && index.h("div", { key: '9ab8df1f353b0d97b69ce92235a51a9c2b80a1f0', class: "file" }, index.h("span", { key: 'c053f405b1f04b4d978ba83c798992b0179a1e8a', class: "icon" }, index.h("slot", { key: 'a89cdaeabb0010b0f3e24e29a57ccc2c870903a5', name: "icon" }, index.h("ion-icon", { key: 'a78a1968eb4bfa67bddab406606c7b7cf88a4fb0', name: this.icon }))), index.h("span", { key: '4665745ad7ca418d864e37e407d8d8d0115a5546', class: "file-name" }, this.file.name)), !this.file && index.h("div", { key: '26db463789b61e8b5913d9622f1b4d258529d7da', class: { empty: true, error: this.loadFailed } }, this.loading ? this.loadingText : this.loadFailed ? this.loadErrorText : this.noFileText), index.h("div", { key: 'd512325b2a5e3bd0afdaf8e4ac8e7d2bea63316f', class: "actions" }, this.uploadable && index.h("span", { key: '20ad1d41c681960231256a79eae77c23b3317bf5' }, index.h("input", { key: '3a3eff2a90cb06463f13cfc75572c2a51b1eebe7', type: "file", hidden: true, ref: (el) => (this.fileInput = el), onChange: (e) => {
                var _a;
                const input = e.target;
                this.selectFile((_a = input.files) === null || _a === void 0 ? void 0 : _a[0]);
                input.value = '';
            } }), this.file
            ? index.h("button", { type: "button", class: "icon-button", title: this.replaceText, "aria-label": this.replaceText, onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, index.h("ion-icon", { name: "cloud-upload-outline" }))
            : index.h("button", { type: "button", class: "secondary", onClick: () => { var _a; return (_a = this.fileInput) === null || _a === void 0 ? void 0 : _a.click(); } }, index.h("ion-icon", { name: "cloud-upload-outline" }), " ", this.uploadText)), this.renderPreview && index.h("button", { key: '2ce3d7d55767ae70835fc7b69a0a47b6140b23a8', type: "button", onClick: () => this.openPreview = !this.openPreview }, this.openPreview ? this.hidePreviewText : this.previewText), this.uploadable && this.file && index.h("button", { key: '097792ee47e3a85f8f4950e905b32e3084a0aa60', type: "button", class: "icon-button", title: this.removeText, "aria-label": this.removeText, onClick: () => this.removeFile() }, index.h("ion-icon", { key: 'b5d74eec848536033ff1f368c48bf237dd590d02', name: "close-outline" })))), this.openPreview && index.h("div", { key: 'd8aa41d878e631ca37436bfd4f60324e37263059', class: "preview" }, this.renderPreview && this.renderPreview(this.file)))));
    }
    static get watchers() { return {
        "link": [{
                "onLinkChange": 0
            }],
        "file": [{
                "onFileChange": 0
            }]
    }; }
};
ApieFilePreview.style = apieFilePreviewCss();

exports.apie_file_preview = ApieFilePreview;
