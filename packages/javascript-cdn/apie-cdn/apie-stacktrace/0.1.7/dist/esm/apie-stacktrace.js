import { p as promiseResolve, b as bootstrapLazy } from './index-a5a1f202.js';
export { s as setNonce } from './index-a5a1f202.js';

/*
 Stencil Client Patch Browser v4.9.0 | MIT Licensed | https://stenciljs.com
 */
const patchBrowser = () => {
    const importMeta = import.meta.url;
    const opts = {};
    if (importMeta !== '') {
        opts.resourcesUrl = new URL('.', importMeta).href;
    }
    return promiseResolve(opts);
};

patchBrowser().then(options => {
  return bootstrapLazy([["apie-class-display_6",[[1,"apie-stacktrace",{"exceptions":[1040],"phpVersion":[1537,"php-version"]}],[2,"apie-filter-overview",{"filterNames":[1040],"inputPrefix":[1537,"input-prefix"],"filters":[1040],"labels":[1040],"filterKey":[32],"filterValue":[32],"showFilterOptions":[32]}],[1,"apie-exception-display",{"message":[1537],"code":[1538],"phpClassName":[1537,"php-class-name"],"trace":[1040],"phpVersion":[1537,"php-version"],"clamped":[32]}],[1,"apie-stack-display",{"trace":[16],"selectedIndex":[32]}],[1,"apie-class-display",{"phpClassName":[1,"php-class-name"]}],[1,"apie-render-code",{"code":[1],"highlightLine":[2,"highlight-line"],"linesToDisplay":[2,"lines-to-display"],"lines":[32]}]]]], options);
});

//# sourceMappingURL=apie-stacktrace.js.map