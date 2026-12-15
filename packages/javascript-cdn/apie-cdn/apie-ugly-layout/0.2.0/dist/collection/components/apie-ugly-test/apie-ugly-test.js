import { Host, h } from "@stencil/core";
import { UglyFormRender } from "../../utils/UglyFormRender";
export class ApieUglyTest {
    constructor() {
        this.renderInfo = new UglyFormRender();
    }
    render() {
        return (h(Host, { key: 'b2fbc58d689facaacc0d7d9babb3aca06f3df4ca' }, h("apie-test-input", { key: '1a350f209d40ab3ef230f311e8c5d34200b0e785', renderInfo: this.renderInfo })));
    }
    static get is() { return "apie-ugly-test"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-ugly-test.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-ugly-test.css"]
        };
    }
}
