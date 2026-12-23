import { r as registerInstance, e as createEvent } from './index-DbNvqFqw.js';

const RouteRedirect = class {
    constructor(hostRef) {
        if (new.target === RouteRedirect)
            registerInstance(this, hostRef);
        this.ionRouteRedirectChanged = createEvent(this, "ionRouteRedirectChanged", 7);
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

export { RouteRedirect as ion_route_redirect };
