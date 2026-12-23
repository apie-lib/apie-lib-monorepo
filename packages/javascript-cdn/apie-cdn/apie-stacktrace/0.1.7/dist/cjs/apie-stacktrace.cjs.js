'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-3a04bf0a.js');

/*
 Stencil Client Patch Browser v4.9.0 | MIT Licensed | https://stenciljs.com
 */
const patchBrowser = () => {
    const importMeta = (typeof document === 'undefined' ? new (require('u' + 'rl').URL)('file:' + __filename).href : (document.currentScript && document.currentScript.src || new URL('apie-stacktrace.cjs.js', document.baseURI).href));
    const opts = {};
    if (importMeta !== '') {
        opts.resourcesUrl = new URL('.', importMeta).href;
    }
    return index.promiseResolve(opts);
};

patchBrowser().then(options => {
  return index.bootstrapLazy([["apie-class-display_6.cjs",[[1,"apie-stacktrace",{"exceptions":[1040],"phpVersion":[1537,"php-version"]}],[2,"apie-filter-overview",{"filterNames":[1040],"inputPrefix":[1537,"input-prefix"],"filters":[1040],"labels":[1040],"filterKey":[32],"filterValue":[32],"showFilterOptions":[32]}],[1,"apie-exception-display",{"message":[1537],"code":[1538],"phpClassName":[1537,"php-class-name"],"trace":[1040],"phpVersion":[1537,"php-version"],"clamped":[32]}],[1,"apie-stack-display",{"trace":[16],"selectedIndex":[32]}],[1,"apie-class-display",{"phpClassName":[1,"php-class-name"]}],[1,"apie-render-code",{"code":[1],"highlightLine":[2,"highlight-line"],"linesToDisplay":[2,"lines-to-display"],"lines":[32]}]]]], options);
});

exports.setNonce = index.setNonce;

//# sourceMappingURL=apie-stacktrace.cjs.js.map