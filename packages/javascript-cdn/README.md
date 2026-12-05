<img src="https://raw.githubusercontent.com/apie-lib/apie-lib-monorepo/main/docs/apie-logo.svg" width="100px" align="left" />
<h1>javascript-cdn</h1>






 [![Latest Stable Version](https://poser.pugx.org/apie/javascript-cdn/v)](https://packagist.org/packages/apie/javascript-cdn) [![Total Downloads](https://poser.pugx.org/apie/javascript-cdn/downloads)](https://packagist.org/packages/apie/javascript-cdn) [![Latest Unstable Version](https://poser.pugx.org/apie/javascript-cdn/v/unstable)](https://packagist.org/packages/apie/javascript-cdn) [![License](https://poser.pugx.org/apie/javascript-cdn/license)](https://packagist.org/packages/apie/javascript-cdn) [![PHP Composer](https://apie-lib.github.io/projectCoverage/coverage-javascript-cdn.svg)](https://apie-lib.github.io/projectCoverage/javascript-cdn/index.html)  

[![PHP Composer](https://github.com/apie-lib/javascript-cdn/actions/workflows/php.yml/badge.svg?event=push)](https://github.com/apie-lib/javascript-cdn/actions/workflows/php.yml)

This package is part of the [Apie](https://github.com/apie-lib) library.
The code is maintained in a monorepo, so PR's need to be sent to the [monorepo](https://github.com/apie-lib/apie-lib-monorepo/pulls)

## Documentation
This PHP package provides a same-origin proxy for JavaScript packages served by jsDelivr. It registers a global `GET /npm/{path}` route and proxies valid npm package paths to `https://cdn.jsdelivr.net/npm/`.

For example, `/npm/@ionic/core@7/dist/ionic/ionic.esm.js` proxies the corresponding jsDelivr asset. The package path, version, and file path are validated; the upstream host is fixed to jsDelivr.

Successful responses for versioned package paths are cached for 2 years. Paths using the `latest` version tag are cached for 10 minutes. Redirects from the CDN are cached the same way and rewritten to the same-origin `/npm/` route (redirects to other hosts return 502). Other error responses are not cached. Versioned responses are sent with `Cache-Control: public, max-age=63072000, immutable` so browsers never revalidate them.

### Fake packages

By default, fake packages are read from the package's `apie-cdn/` directory. To use a different directory, pass it as the third constructor argument to `JavascriptCdnProxy`. Files under that directory override jsDelivr files using the same path structure. For example:

```text
fake-packages/
└── apie-stacktrace/
    └── 0.1.7/
        └── dist/
            └── apie-stacktrace/
                └── apie-stacktrace.esm.js
```

The file above is returned for `/npm/apie-stacktrace@0.1.6/dist/apie-stacktrace/apie-stacktrace.esm.js`; if a package directory exists under `apie-cdn/`, only the local files are used and a missing version or file returns a 404 instead of falling back to jsDelivr. Packages without a local directory are proxied to jsDelivr.

This package is PHP-only and does not change the CDN URLs currently emitted by `apie/html-builders` or the layout packages.
