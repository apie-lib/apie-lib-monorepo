import { Host, h } from "@stencil/core";
export class Apie3dsPreview {
    constructor() {
        this.stopRendering = null;
        this.file = null;
        this.errorText = 'Could not read this 3D model';
        this.failed = false;
    }
    onFileChange(newFile) {
        this.dispose();
        this.failed = false;
        if (newFile === null || !this.container) {
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (this.file === newFile) {
                this.show(reader.result).catch(() => (this.failed = true));
            }
        };
        reader.readAsArrayBuffer(newFile);
    }
    componentDidLoad() {
        this.onFileChange(this.file);
    }
    disconnectedCallback() {
        this.dispose();
    }
    dispose() {
        var _a;
        (_a = this.stopRendering) === null || _a === void 0 ? void 0 : _a.call(this);
        this.stopRendering = null;
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
    async show(data) {
        // loaded lazily so three.js is only downloaded when a 3ds file is previewed
        const THREE = await import('three');
        const { TDSLoader } = await import('three/examples/jsm/loaders/TDSLoader.js');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
        if (!this.container) {
            return;
        }
        const model = new TDSLoader().parse(data, '');
        const scene = new THREE.Scene();
        scene.add(model);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x444466, 1.5));
        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(1, 2, 3);
        scene.add(light);
        const box = new THREE.Box3().setFromObject(model);
        if (box.isEmpty()) {
            throw new Error('empty model');
        }
        const center = box.getCenter(new THREE.Vector3());
        const radius = box.getSize(new THREE.Vector3()).length() / 2 || 1;
        const width = this.container.clientWidth || 400;
        const height = this.container.clientHeight || 300;
        const camera = new THREE.PerspectiveCamera(45, width / height, radius / 100, radius * 100);
        camera.position.copy(center).add(new THREE.Vector3(1, 0.8, 1).normalize().multiplyScalar(radius * 2.5));
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(width, height);
        this.container.appendChild(renderer.domElement);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.copy(center);
        controls.update();
        let frame = 0;
        const animate = () => {
            frame = requestAnimationFrame(animate);
            renderer.render(scene, camera);
        };
        animate();
        const observer = new ResizeObserver(() => {
            const w = this.container.clientWidth;
            const h = this.container.clientHeight;
            if (w && h) {
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                renderer.setSize(w, h);
            }
        });
        observer.observe(this.container);
        this.stopRendering = () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            controls.dispose();
            renderer.dispose();
        };
    }
    render() {
        return (h(Host, { key: 'db41604858720b23314ffbd58d082228e6af8726' }, this.failed && h("p", { key: '0550a8b091f2494ffb9b599120b5e4a80ee939de', class: "error" }, this.errorText), h("div", { key: '754d5784aa275a914c777f221a6801e915241771', class: "viewer", ref: (el) => (this.container = el) })));
    }
    static get is() { return "apie-3ds-preview"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-3ds-preview.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-3ds-preview.css"]
        };
    }
    static get properties() {
        return {
            "file": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "File | null",
                    "resolved": "File",
                    "references": {
                        "File": {
                            "location": "global",
                            "id": "global::File"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "defaultValue": "null"
            },
            "errorText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error-text",
                "defaultValue": "'Could not read this 3D model'"
            }
        };
    }
    static get states() {
        return {
            "failed": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "file",
                "methodName": "onFileChange"
            }];
    }
}
