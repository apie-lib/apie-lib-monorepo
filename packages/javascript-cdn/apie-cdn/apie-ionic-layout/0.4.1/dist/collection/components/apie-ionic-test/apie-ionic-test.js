import { Host, h } from "@stencil/core";
import { IonicFormRender } from "../../utils/IonicFormRender";
export class ApieIonicTest {
    constructor() {
        this.renderInfo = new IonicFormRender();
    }
    render() {
        return (h(Host, { key: '963d1b0c42a8aa20d223b7a3487cc3f458a3ee30' }, h("apie-test-input", { key: '774192518fdc47f028a8b73d13883baa2ac41a4b', renderInfo: this.renderInfo })));
    }
    static get is() { return "apie-ionic-test"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-ionic-test.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-ionic-test.css"]
        };
    }
}
