import { Component, Host, h, Prop, Watch, State } from '@stencil/core';

@Component({
  tag: 'apie-3ds-preview',
  styleUrl: 'apie-3ds-preview.css',
  shadow: true,
})
export class Apie3dsPreview {
  private container: HTMLElement;

  private stopRendering: (() => void) | null = null;

  @Prop() file: File | null = null;

  @Prop() errorText: string = 'Could not read this 3D model';

  @State() private failed: boolean = false;

  @Watch('file')
  onFileChange(newFile: File | null) {
    this.dispose();
    this.failed = false;
    if (newFile === null || !this.container) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (this.file === newFile) {
        this.show(reader.result as ArrayBuffer).catch(() => (this.failed = true));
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

  private dispose() {
    this.stopRendering?.();
    this.stopRendering = null;
    if (this.container) {
      this.container.innerHTML = '';
    }
  }

  private async show(data: ArrayBuffer) {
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
    return (
      <Host>
        {this.failed && <p class="error">{this.errorText}</p>}
        <div class="viewer" ref={(el) => (this.container = el)}></div>
      </Host>
    );
  }
}
