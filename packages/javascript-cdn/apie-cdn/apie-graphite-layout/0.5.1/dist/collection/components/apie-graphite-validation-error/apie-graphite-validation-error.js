import { h } from "@stencil/core";
export class ApieGraphiteValidationError {
    constructor() {
        this.valid = false;
    }
    render() {
        const style = {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between', // Adjusts space between icon, message, and cross icon
            padding: '15px',
            backgroundColor: this.valid ? '#d4edda' : '#f8d7da', // Green if valid, red otherwise
            color: this.valid ? '#155724' : '#721c24', // Green text if valid, red otherwise
            border: `1px solid ${this.valid ? '#c3e6cb' : '#f5c6cb'}`, // Green border if valid, red otherwise
            borderRadius: '5px',
            fontSize: '14px',
            margin: '15px',
            maxWidth: '100%',
        };
        const iconStyle = {
            margin: '10px',
            fontSize: '18px',
            color: this.valid ? '#155724' : '#721c24', // Green icon if valid, red otherwise
        };
        const crossIconStyle = {
            marginLeft: '10px',
            fontSize: '18px',
            color: '#721c24',
        };
        return (h("div", { key: 'b220a8998cb073a97c38496b6f6413053bafa9a2', style: style }, h("ion-icon", { key: '188787f4d05f450c257dbe371e1a1e68f1d3bb50', name: this.valid ? 'checkmark-circle-outline' : 'alert-circle-outline', style: iconStyle }), h("span", { key: 'eb52bef47de570278c638c0b155acc59c8443901' }, this.message), this.valid && h("div", { key: '8921f7dd369cce0bc56735605d091d8f64817ca2', style: crossIconStyle }), !this.valid && (h("ion-icon", { key: '4ea76f8a5a14c3a4c865ae02e139ffc171eeb624', name: "close-outline", style: crossIconStyle }))));
    }
    static get is() { return "apie-graphite-validation-error"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["apie-graphite-validation-error.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["apie-graphite-validation-error.css"]
        };
    }
    static get properties() {
        return {
            "message": {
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
                "attribute": "message"
            },
            "valid": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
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
                "attribute": "valid",
                "defaultValue": "false"
            }
        };
    }
}
