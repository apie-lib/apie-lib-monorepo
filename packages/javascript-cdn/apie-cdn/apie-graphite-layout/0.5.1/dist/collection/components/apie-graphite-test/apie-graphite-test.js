import { Host, h } from "@stencil/core";
import { GraphiteFormRender } from "../../utils/GraphiteFormRender";
export class ApieGraphiteTest {
    constructor() {
        this.renderInfo = new GraphiteFormRender();
    }
    render() {
        return (h(Host, { key: '5405dd1be3d82b837be250bc8d10185524f23ecb' }, h("apie-test-input", { key: '9a9f1fda565696fa8037695172300599641d6021', renderInfo: this.renderInfo })));
    }
    static get is() { return "apie-graphite-test"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-graphite-test.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-graphite-test.css"]
        };
    }
}
