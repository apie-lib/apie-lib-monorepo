'use strict';

var index = require('./index-C12yz2Jc.js');

const RouteRedirect = class {
    constructor(hostRef) {
        if (new.target === RouteRedirect)
            index.registerInstance(this, hostRef);
        this.ionRouteRedirectChanged = index.createEvent(this, "ionRouteRedirectChanged", 7);
        this.from = undefined;
        this.to = undefined;
    }
    propDidChange() {
        this.ionRouteRedirectChanged.emit();
    }
    connectedCallback() {
        this.ionRouteRedirectChanged.emit();
    }
    static get watchers() { return {
        "from": [{
                "propDidChange": 0
            }],
        "to": [{
                "propDidChange": 0
            }]
    }; }
};

exports.ion_route_redirect = RouteRedirect;
