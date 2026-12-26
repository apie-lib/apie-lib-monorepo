<?php
/**
 * @codeCoverageIgnore
 */
return array(
  '*' =>
  array(
    'Field Name' => '*',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.5: HTTP Semantics]',
    'Comments' => '(reserved)',
    'Active' => true,
  ),
  'a-im' =>
  array(
    'Field Name' => 'A-IM',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3229: Delta encoding in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'aauth-access' =>
  array(
    'Field Name' => 'AAuth-Access',
    'Status' => 'provisional',
    'Structured Type' => 'None (carries an opaque session token)',
    'Reference' => '[https://openid.net/specs/aauth-protocol-1_0.html#aauth-access]',
    'Comments' => 'Response header carrying a session token from a resource to an agent.',
    'Active' => true,
  ),
  'aauth-budget' =>
  array(
    'Field Name' => 'AAuth-Budget',
    'Status' => 'provisional',
    'Structured Type' => 'Dictionary',
    'Reference' => '[https://openid.net/specs/aauth-budgets-1_0.html#aauth-budget-header]',
    'Comments' => 'Response header reporting what a request cost and what budget remains.',
    'Active' => true,
  ),
  'aauth-capabilities' =>
  array(
    'Field Name' => 'AAuth-Capabilities',
    'Status' => 'provisional',
    'Structured Type' => 'List',
    'Reference' => '[https://openid.net/specs/aauth-protocol-1_0.html#aauth-capabilities]',
    'Comments' => 'Request header declaring the capabilities an agent can handle.',
    'Active' => true,
  ),
  'aauth-requirement' =>
  array(
    'Field Name' => 'AAuth-Requirement',
    'Status' => 'provisional',
    'Structured Type' => 'Dictionary',
    'Reference' => '[https://openid.net/specs/aauth-protocol-1_0.html#requirement-responses]',
    'Comments' => 'Response header naming what a resource requires of an AAuth agent.',
    'Active' => true,
  ),
  'accept' =>
  array(
    'Field Name' => 'Accept',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-additions' =>
  array(
    'Field Name' => 'Accept-Additions',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2324: Hyper Text Coffee Pot Control Protocol (HTCPCP/1.0)]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-ch' =>
  array(
    'Field Name' => 'Accept-CH',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 8942, Section 3.1: HTTP Client Hints]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-charset' =>
  array(
    'Field Name' => 'Accept-Charset',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-datetime' =>
  array(
    'Field Name' => 'Accept-Datetime',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7089: HTTP Framework for Time-Based Access to Resource States -- Memento]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-encoding' =>
  array(
    'Field Name' => 'Accept-Encoding',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-features' =>
  array(
    'Field Name' => 'Accept-Features',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2295: Transparent Content Negotiation in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-language' =>
  array(
    'Field Name' => 'Accept-Language',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-patch' =>
  array(
    'Field Name' => 'Accept-Patch',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 5789: PATCH Method for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-post' =>
  array(
    'Field Name' => 'Accept-Post',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Linked Data Platform 1.0]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-query' =>
  array(
    'Field Name' => 'Accept-Query',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 10008, Section 3: The HTTP QUERY Method]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-ranges' =>
  array(
    'Field Name' => 'Accept-Ranges',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 14.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'accept-signature' =>
  array(
    'Field Name' => 'Accept-Signature',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9421, Section 5.1: HTTP Message Signatures]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control' =>
  array(
    'Field Name' => 'Access-Control',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Access Control for Cross-site Requests]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-allow-credentials' =>
  array(
    'Field Name' => 'Access-Control-Allow-Credentials',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-allow-headers' =>
  array(
    'Field Name' => 'Access-Control-Allow-Headers',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-allow-methods' =>
  array(
    'Field Name' => 'Access-Control-Allow-Methods',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-allow-origin' =>
  array(
    'Field Name' => 'Access-Control-Allow-Origin',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-expose-headers' =>
  array(
    'Field Name' => 'Access-Control-Expose-Headers',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-max-age' =>
  array(
    'Field Name' => 'Access-Control-Max-Age',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-request-headers' =>
  array(
    'Field Name' => 'Access-Control-Request-Headers',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'access-control-request-method' =>
  array(
    'Field Name' => 'Access-Control-Request-Method',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'activate-storage-access' =>
  array(
    'Field Name' => 'Activate-Storage-Access',
    'Status' => 'provisional',
    'Structured Type' => 'Item',
    'Reference' => '[https://privacycg.github.io/storage-access-headers]',
    'Comments' => '',
    'Active' => true,
  ),
  'age' =>
  array(
    'Field Name' => 'Age',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9111, Section 5.1: HTTP Caching]',
    'Comments' => '',
    'Active' => true,
  ),
  'allow' =>
  array(
    'Field Name' => 'Allow',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.2.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'alpn' =>
  array(
    'Field Name' => 'ALPN',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7639, Section 2: The ALPN HTTP Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'alt-svc' =>
  array(
    'Field Name' => 'Alt-Svc',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7838: HTTP Alternative Services]',
    'Comments' => '',
    'Active' => true,
  ),
  'alt-used' =>
  array(
    'Field Name' => 'Alt-Used',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7838: HTTP Alternative Services]',
    'Comments' => '',
    'Active' => true,
  ),
  'alternates' =>
  array(
    'Field Name' => 'Alternates',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2295: Transparent Content Negotiation in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'amp-cache-transform' =>
  array(
    'Field Name' => 'AMP-Cache-Transform',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[AMP-Cache-Transform HTTP request header]',
    'Comments' => '',
    'Active' => true,
  ),
  'apply-to-redirect-ref' =>
  array(
    'Field Name' => 'Apply-To-Redirect-Ref',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4437: Web Distributed Authoring and Versioning (WebDAV) Redirect Reference Resources]',
    'Comments' => '',
    'Active' => true,
  ),
  'authentication-control' =>
  array(
    'Field Name' => 'Authentication-Control',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8053, Section 4: HTTP Authentication Extensions for Interactive Clients]',
    'Comments' => '',
    'Active' => true,
  ),
  'authentication-info' =>
  array(
    'Field Name' => 'Authentication-Info',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.6.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'authorization' =>
  array(
    'Field Name' => 'Authorization',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.6.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'available-dictionary' =>
  array(
    'Field Name' => 'Available-Dictionary',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9842, Section 2.2: Compression Dictionary Transport]',
    'Comments' => '',
    'Active' => true,
  ),
  'c-ext' =>
  array(
    'Field Name' => 'C-Ext',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'c-man' =>
  array(
    'Field Name' => 'C-Man',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'c-opt' =>
  array(
    'Field Name' => 'C-Opt',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'c-pep' =>
  array(
    'Field Name' => 'C-PEP',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PEP - an Extension Mechanism for HTTP]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'c-pep-info' =>
  array(
    'Field Name' => 'C-PEP-Info',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[PEP - an Extension Mechanism for HTTP]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'cache-control' =>
  array(
    'Field Name' => 'Cache-Control',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9111, Section 5.2: HTTP Caching]',
    'Comments' => '',
    'Active' => true,
  ),
  'cache-group-invalidation' =>
  array(
    'Field Name' => 'Cache-Group-Invalidation',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 9875: HTTP Cache Groups]',
    'Comments' => '',
    'Active' => true,
  ),
  'cache-groups' =>
  array(
    'Field Name' => 'Cache-Groups',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 9875: HTTP Cache Groups]',
    'Comments' => '',
    'Active' => true,
  ),
  'cache-status' =>
  array(
    'Field Name' => 'Cache-Status',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 9211: The Cache-Status HTTP Response Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'cal-managed-id' =>
  array(
    'Field Name' => 'Cal-Managed-ID',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8607, Section 5.1: Calendaring Extensions to WebDAV (CalDAV): Managed Attachments]',
    'Comments' => '',
    'Active' => true,
  ),
  'caldav-timezones' =>
  array(
    'Field Name' => 'CalDAV-Timezones',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7809, Section 7.1: Calendaring Extensions to WebDAV (CalDAV): Time Zones by Reference]',
    'Comments' => '',
    'Active' => true,
  ),
  'capsule-protocol' =>
  array(
    'Field Name' => 'Capsule-Protocol',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9297: HTTP Datagrams and the Capsule Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'cdn-cache-control' =>
  array(
    'Field Name' => 'CDN-Cache-Control',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9213: Targeted HTTP Cache Control]',
    'Comments' => 'Cache directives targeted at content delivery networks',
    'Active' => true,
  ),
  'cdn-loop' =>
  array(
    'Field Name' => 'CDN-Loop',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8586: Loop Detection in Content Delivery Networks (CDNs)]',
    'Comments' => '',
    'Active' => true,
  ),
  'cert-not-after' =>
  array(
    'Field Name' => 'Cert-Not-After',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8739, Section 3.3: Support for Short-Term, Automatically Renewed (STAR) Certificates in the Automated Certificate Management Environment (ACME)]',
    'Comments' => '',
    'Active' => true,
  ),
  'cert-not-before' =>
  array(
    'Field Name' => 'Cert-Not-Before',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8739, Section 3.3: Support for Short-Term, Automatically Renewed (STAR) Certificates in the Automated Certificate Management Environment (ACME)]',
    'Comments' => '',
    'Active' => true,
  ),
  'clear-site-data' =>
  array(
    'Field Name' => 'Clear-Site-Data',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Clear Site Data]',
    'Comments' => '',
    'Active' => true,
  ),
  'client-cert' =>
  array(
    'Field Name' => 'Client-Cert',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9440, Section 2: Client-Cert HTTP Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'client-cert-chain' =>
  array(
    'Field Name' => 'Client-Cert-Chain',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 9440, Section 2: Client-Cert HTTP Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'close' =>
  array(
    'Field Name' => 'Close',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9112, Section 9.6: HTTP/1.1]',
    'Comments' => '(reserved)',
    'Active' => true,
  ),
  'cmcd-object' =>
  array(
    'Field Name' => 'CMCD-Object',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5004 Common Media Client Data]',
    'Comments' => '',
    'Active' => true,
  ),
  'cmcd-request' =>
  array(
    'Field Name' => 'CMCD-Request',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5004 Common Media Client Data]',
    'Comments' => '',
    'Active' => true,
  ),
  'cmcd-session' =>
  array(
    'Field Name' => 'CMCD-Session',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5004 Common Media Client Data]',
    'Comments' => '',
    'Active' => true,
  ),
  'cmcd-status' =>
  array(
    'Field Name' => 'CMCD-Status',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5004 Common Media Client Data]',
    'Comments' => '',
    'Active' => true,
  ),
  'cmsd-dynamic' =>
  array(
    'Field Name' => 'CMSD-Dynamic',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5006 Common Media Server Data (CMSD)]',
    'Comments' => '',
    'Active' => true,
  ),
  'cmsd-static' =>
  array(
    'Field Name' => 'CMSD-Static',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [CTA-5006 Common Media Server Data (CMSD)]',
    'Comments' => '',
    'Active' => true,
  ),
  'concealed-auth-export' =>
  array(
    'Field Name' => 'Concealed-Auth-Export',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9729: The Concealed HTTP Authentication Scheme]',
    'Comments' => '',
    'Active' => true,
  ),
  'configuration-context' =>
  array(
    'Field Name' => 'Configuration-Context',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[OSLC Configuration Management Version 1.0. Part 3: Configuration Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'connect-udp-bind' =>
  array(
    'Field Name' => 'Connect-UDP-Bind',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC-ietf-masque-connect-udp-listen-16: Proxying Bound UDP in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'connection' =>
  array(
    'Field Name' => 'Connection',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 7.6.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-base' =>
  array(
    'Field Name' => 'Content-Base',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => 'Obsoleted by [RFC 2616: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Active' => true,
  ),
  'content-digest' =>
  array(
    'Field Name' => 'Content-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9530, Section 2: Digest Fields]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-disposition' =>
  array(
    'Field Name' => 'Content-Disposition',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6266: Use of the Content-Disposition Header Field in the Hypertext Transfer Protocol (HTTP)]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-encoding' =>
  array(
    'Field Name' => 'Content-Encoding',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-id' =>
  array(
    'Field Name' => 'Content-ID',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[The HTTP Distribution and Replication Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-language' =>
  array(
    'Field Name' => 'Content-Language',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.5: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-length' =>
  array(
    'Field Name' => 'Content-Length',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.6: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-location' =>
  array(
    'Field Name' => 'Content-Location',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.7: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-md5' =>
  array(
    'Field Name' => 'Content-MD5',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2616, Section 14.15: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => 'Obsoleted by [RFC 7231, Appendix B: Hypertext Transfer Protocol (HTTP/1.1): Semantics and Content]',
    'Active' => true,
  ),
  'content-range' =>
  array(
    'Field Name' => 'Content-Range',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 14.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-script-type' =>
  array(
    'Field Name' => 'Content-Script-Type',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[HTML 4.01 Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-security-policy' =>
  array(
    'Field Name' => 'Content-Security-Policy',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Content Security Policy Level 3]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-security-policy-report-only' =>
  array(
    'Field Name' => 'Content-Security-Policy-Report-Only',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Content Security Policy Level 3]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-style-type' =>
  array(
    'Field Name' => 'Content-Style-Type',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[HTML 4.01 Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-type' =>
  array(
    'Field Name' => 'Content-Type',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'content-version' =>
  array(
    'Field Name' => 'Content-Version',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'cookie' =>
  array(
    'Field Name' => 'Cookie',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC-ietf-httpbis-rfc6265bis-22, Section 5.8.1: Cookies: HTTP State Management Mechanism]',
    'Comments' => '',
    'Active' => true,
  ),
  'cookie2' =>
  array(
    'Field Name' => 'Cookie2',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2965: HTTP State Management Mechanism]',
    'Comments' => 'Obsoleted by [RFC 6265: HTTP State Management Mechanism]',
    'Active' => true,
  ),
  'cross-origin-embedder-policy' =>
  array(
    'Field Name' => 'Cross-Origin-Embedder-Policy',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'cross-origin-embedder-policy-report-only' =>
  array(
    'Field Name' => 'Cross-Origin-Embedder-Policy-Report-Only',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'cross-origin-opener-policy' =>
  array(
    'Field Name' => 'Cross-Origin-Opener-Policy',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'cross-origin-opener-policy-report-only' =>
  array(
    'Field Name' => 'Cross-Origin-Opener-Policy-Report-Only',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'cross-origin-resource-policy' =>
  array(
    'Field Name' => 'Cross-Origin-Resource-Policy',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'cta-common-access-token' =>
  array(
    'Field Name' => 'CTA-Common-Access-Token',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[CTA]; [Chris_Lemmons]',
    'Comments' => '',
    'Active' => true,
  ),
  'dasl' =>
  array(
    'Field Name' => 'DASL',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 5323: Web Distributed Authoring and Versioning (WebDAV) SEARCH]',
    'Comments' => '',
    'Active' => true,
  ),
  'date' =>
  array(
    'Field Name' => 'Date',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 6.6.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'dav' =>
  array(
    'Field Name' => 'DAV',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'default-style' =>
  array(
    'Field Name' => 'Default-Style',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[HTML 4.01 Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'delta-base' =>
  array(
    'Field Name' => 'Delta-Base',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3229: Delta encoding in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'deprecation' =>
  array(
    'Field Name' => 'Deprecation',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9745, Section 2: The Deprecation HTTP Response Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'depth' =>
  array(
    'Field Name' => 'Depth',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'derived-from' =>
  array(
    'Field Name' => 'Derived-From',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'destination' =>
  array(
    'Field Name' => 'Destination',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'detached-jws' =>
  array(
    'Field Name' => 'Detached-JWS',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9635: Grant Negotiation and Authorization Protocol (GNAP)]',
    'Comments' => '',
    'Active' => true,
  ),
  'dictionary-id' =>
  array(
    'Field Name' => 'Dictionary-ID',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 9842, Section 2.3: Compression Dictionary Transport]',
    'Comments' => '',
    'Active' => true,
  ),
  'differential-id' =>
  array(
    'Field Name' => 'Differential-ID',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[The HTTP Distribution and Replication Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'digest' =>
  array(
    'Field Name' => 'Digest',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 3230: Instance Digests in HTTP]',
    'Comments' => 'Obsoleted by [RFC 9530, Section 1.3: Digest Fields]',
    'Active' => true,
  ),
  'dpop' =>
  array(
    'Field Name' => 'DPoP',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9449: OAuth 2.0 Demonstrating Proof of Possession (DPoP)]',
    'Comments' => '',
    'Active' => true,
  ),
  'dpop-nonce' =>
  array(
    'Field Name' => 'DPoP-Nonce',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9449: OAuth 2.0 Demonstrating Proof of Possession (DPoP)]',
    'Comments' => '',
    'Active' => true,
  ),
  'early-data' =>
  array(
    'Field Name' => 'Early-Data',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8470: Using Early Data in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'ediint-features' =>
  array(
    'Field Name' => 'EDIINT-Features',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[RFC 6017: Electronic Data Interchange - Internet Integration (EDIINT) Features Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'etag' =>
  array(
    'Field Name' => 'ETag',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.8.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'expect' =>
  array(
    'Field Name' => 'Expect',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.1.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'expect-ct' =>
  array(
    'Field Name' => 'Expect-CT',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[RFC 9163: Expect-CT Extension for HTTP]',
    'Comments' => 'Obsoleted by [IESG]; [HTTPBIS]',
    'Active' => true,
  ),
  'expires' =>
  array(
    'Field Name' => 'Expires',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9111, Section 5.3: HTTP Caching]',
    'Comments' => '',
    'Active' => true,
  ),
  'ext' =>
  array(
    'Field Name' => 'Ext',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'forwarded' =>
  array(
    'Field Name' => 'Forwarded',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7239: Forwarded HTTP Extension]',
    'Comments' => '',
    'Active' => true,
  ),
  'from' =>
  array(
    'Field Name' => 'From',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.1.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'getprofile' =>
  array(
    'Field Name' => 'GetProfile',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Implementation of OPS Over HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'hobareg' =>
  array(
    'Field Name' => 'Hobareg',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7486, Section 6.1.1: HTTP Origin-Bound Authentication (HOBA)]',
    'Comments' => '',
    'Active' => true,
  ),
  'host' =>
  array(
    'Field Name' => 'Host',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 7.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'http2-settings' =>
  array(
    'Field Name' => 'HTTP2-Settings',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 7540, Section 3.2.1: Hypertext Transfer Protocol Version 2 (HTTP/2)]',
    'Comments' => 'Obsolete; see [Section 11.1 of RFC 9113]',
    'Active' => true,
  ),
  'if' =>
  array(
    'Field Name' => 'If',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-match' =>
  array(
    'Field Name' => 'If-Match',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 13.1.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-modified-since' =>
  array(
    'Field Name' => 'If-Modified-Since',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 13.1.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-none-match' =>
  array(
    'Field Name' => 'If-None-Match',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 13.1.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-range' =>
  array(
    'Field Name' => 'If-Range',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 13.1.5: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-schedule-tag-match' =>
  array(
    'Field Name' => 'If-Schedule-Tag-Match',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[ RFC 6338: Scheduling Extensions to CalDAV]',
    'Comments' => '',
    'Active' => true,
  ),
  'if-unmodified-since' =>
  array(
    'Field Name' => 'If-Unmodified-Since',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 13.1.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'im' =>
  array(
    'Field Name' => 'IM',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3229: Delta encoding in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'include-referred-token-binding-id' =>
  array(
    'Field Name' => 'Include-Referred-Token-Binding-ID',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8473: Token Binding over HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'incremental' =>
  array(
    'Field Name' => 'Incremental',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[RFC 10036: Incremental Forwarding of HTTP Messages]',
    'Comments' => '',
    'Active' => true,
  ),
  'isolation' =>
  array(
    'Field Name' => 'Isolation',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[OData Version 4.01 Part 1: Protocol]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'keep-alive' =>
  array(
    'Field Name' => 'Keep-Alive',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'label' =>
  array(
    'Field Name' => 'Label',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3253: Versioning Extensions to WebDAV: (Web Distributed Authoring and Versioning)]',
    'Comments' => '',
    'Active' => true,
  ),
  'last-event-id' =>
  array(
    'Field Name' => 'Last-Event-ID',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'last-modified' =>
  array(
    'Field Name' => 'Last-Modified',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 8.8.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'link' =>
  array(
    'Field Name' => 'Link',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8288: Web Linking]',
    'Comments' => '',
    'Active' => true,
  ),
  'link-template' =>
  array(
    'Field Name' => 'Link-Template',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9652: The Link-Template HTTP Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'location' =>
  array(
    'Field Name' => 'Location',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.2.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'lock-token' =>
  array(
    'Field Name' => 'Lock-Token',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'man' =>
  array(
    'Field Name' => 'Man',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'max-forwards' =>
  array(
    'Field Name' => 'Max-Forwards',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 7.6.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'memento-datetime' =>
  array(
    'Field Name' => 'Memento-Datetime',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7089: HTTP Framework for Time-Based Access to Resource States -- Memento]',
    'Comments' => '',
    'Active' => true,
  ),
  'meter' =>
  array(
    'Field Name' => 'Meter',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2227: Simple Hit-Metering and Usage-Limiting for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'method-check' =>
  array(
    'Field Name' => 'Method-Check',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Access Control for Cross-site Requests]',
    'Comments' => '',
    'Active' => true,
  ),
  'method-check-expires' =>
  array(
    'Field Name' => 'Method-Check-Expires',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Access Control for Cross-site Requests]',
    'Comments' => '',
    'Active' => true,
  ),
  'mime-version' =>
  array(
    'Field Name' => 'MIME-Version',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9112, Appendix B.1: HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'negotiate' =>
  array(
    'Field Name' => 'Negotiate',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2295: Transparent Content Negotiation in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'nel' =>
  array(
    'Field Name' => 'NEL',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Network Error Logging]',
    'Comments' => '',
    'Active' => true,
  ),
  'no-vary-search' =>
  array(
    'Field Name' => 'No-Vary-Search',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC-ietf-httpbis-no-vary-search-10: The No-Vary-Search HTTP Caching Extension]',
    'Comments' => '',
    'Active' => true,
  ),
  'odata-entityid' =>
  array(
    'Field Name' => 'OData-EntityId',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[OData Version 4.01 Part 1: Protocol]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'odata-isolation' =>
  array(
    'Field Name' => 'OData-Isolation',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[OData Version 4.01 Part 1: Protocol]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'odata-maxversion' =>
  array(
    'Field Name' => 'OData-MaxVersion',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[OData Version 4.01 Part 1: Protocol]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'odata-version' =>
  array(
    'Field Name' => 'OData-Version',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[OData Version 4.01 Part 1: Protocol]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'opt' =>
  array(
    'Field Name' => 'Opt',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2774: An HTTP Extension Framework]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'optional-www-authenticate' =>
  array(
    'Field Name' => 'Optional-WWW-Authenticate',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8053, Section 3: HTTP Authentication Extensions for Interactive Clients]',
    'Comments' => '',
    'Active' => true,
  ),
  'ordering-type' =>
  array(
    'Field Name' => 'Ordering-Type',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3648: Web Distributed Authoring and Versioning (WebDAV) Ordered Collections Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'origin' =>
  array(
    'Field Name' => 'Origin',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6454: The Web Origin Concept]',
    'Comments' => '',
    'Active' => true,
  ),
  'origin-agent-cluster' =>
  array(
    'Field Name' => 'Origin-Agent-Cluster',
    'Status' => 'permanent',
    'Structured Type' => 'Item',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'oscore' =>
  array(
    'Field Name' => 'OSCORE',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8613, Section 11.1: Object Security for Constrained RESTful Environments (OSCORE)]',
    'Comments' => '',
    'Active' => true,
  ),
  'oslc-core-version' =>
  array(
    'Field Name' => 'OSLC-Core-Version',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[OASIS Project Specification 01]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'overwrite' =>
  array(
    'Field Name' => 'Overwrite',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'p3p' =>
  array(
    'Field Name' => 'P3P',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[The Platform for Privacy Preferences 1.0 (P3P1.0) Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'pep' =>
  array(
    'Field Name' => 'PEP',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PEP - an Extension Mechanism for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'pep-info' =>
  array(
    'Field Name' => 'PEP-Info',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PEP - an Extension Mechanism for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'permissions-policy' =>
  array(
    'Field Name' => 'Permissions-Policy',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Permissions Policy]',
    'Comments' => '',
    'Active' => true,
  ),
  'pics-label' =>
  array(
    'Field Name' => 'PICS-Label',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PICS Label Distribution Label Syntax and Communication Protocols]',
    'Comments' => '',
    'Active' => true,
  ),
  'ping-from' =>
  array(
    'Field Name' => 'Ping-From',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'ping-to' =>
  array(
    'Field Name' => 'Ping-To',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'position' =>
  array(
    'Field Name' => 'Position',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 3648: Web Distributed Authoring and Versioning (WebDAV) Ordered Collections Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'pragma' =>
  array(
    'Field Name' => 'Pragma',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[RFC 9111, Section 5.4: HTTP Caching]',
    'Comments' => '',
    'Active' => true,
  ),
  'prefer' =>
  array(
    'Field Name' => 'Prefer',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7240: Prefer Header for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'preference-applied' =>
  array(
    'Field Name' => 'Preference-Applied',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7240: Prefer Header for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'priority' =>
  array(
    'Field Name' => 'Priority',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9218: Extensible Prioritization Scheme for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'profileobject' =>
  array(
    'Field Name' => 'ProfileObject',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Implementation of OPS Over HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'protocol' =>
  array(
    'Field Name' => 'Protocol',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PICS Label Distribution Label Syntax and Communication Protocols]',
    'Comments' => '',
    'Active' => true,
  ),
  'protocol-info' =>
  array(
    'Field Name' => 'Protocol-Info',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[White Paper: Joint Electronic Payment Initiative]',
    'Comments' => '',
    'Active' => true,
  ),
  'protocol-query' =>
  array(
    'Field Name' => 'Protocol-Query',
    'Status' => 'deprecated',
    'Structured Type' => '',
    'Reference' => '[White Paper: Joint Electronic Payment Initiative]',
    'Comments' => '',
    'Active' => true,
  ),
  'protocol-request' =>
  array(
    'Field Name' => 'Protocol-Request',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[PICS Label Distribution Label Syntax and Communication Protocols]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-authenticate' =>
  array(
    'Field Name' => 'Proxy-Authenticate',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.7.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-authentication-info' =>
  array(
    'Field Name' => 'Proxy-Authentication-Info',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.7.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-authorization' =>
  array(
    'Field Name' => 'Proxy-Authorization',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.7.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-features' =>
  array(
    'Field Name' => 'Proxy-Features',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Notification for Proxy Caches]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-instruction' =>
  array(
    'Field Name' => 'Proxy-Instruction',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Notification for Proxy Caches]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-public-address' =>
  array(
    'Field Name' => 'Proxy-Public-Address',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC-ietf-masque-connect-udp-listen-16: Proxying Bound UDP in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'proxy-status' =>
  array(
    'Field Name' => 'Proxy-Status',
    'Status' => 'permanent',
    'Structured Type' => 'List',
    'Reference' => '[RFC 9209: The Proxy-Status HTTP Response Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'public' =>
  array(
    'Field Name' => 'Public',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'public-key-pins' =>
  array(
    'Field Name' => 'Public-Key-Pins',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7469: Public Key Pinning Extension for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'public-key-pins-report-only' =>
  array(
    'Field Name' => 'Public-Key-Pins-Report-Only',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 7469: Public Key Pinning Extension for HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'range' =>
  array(
    'Field Name' => 'Range',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 14.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'redirect-ref' =>
  array(
    'Field Name' => 'Redirect-Ref',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4437: Web Distributed Authoring and Versioning (WebDAV) Redirect Reference Resources]',
    'Comments' => '',
    'Active' => true,
  ),
  'referer' =>
  array(
    'Field Name' => 'Referer',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.1.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'referer-root' =>
  array(
    'Field Name' => 'Referer-Root',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Access Control for Cross-site Requests]',
    'Comments' => '',
    'Active' => true,
  ),
  'referrer-policy' =>
  array(
    'Field Name' => 'Referrer-Policy',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Referrer Policy]',
    'Comments' => 'The header name does not share the HTTP Referer header\'s misspelling.',
    'Active' => true,
  ),
  'refresh' =>
  array(
    'Field Name' => 'Refresh',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
  'repeatability-client-id' =>
  array(
    'Field Name' => 'Repeatability-Client-ID',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Repeatable Requests Version 1.0]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'repeatability-first-sent' =>
  array(
    'Field Name' => 'Repeatability-First-Sent',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Repeatable Requests Version 1.0]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'repeatability-request-id' =>
  array(
    'Field Name' => 'Repeatability-Request-ID',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Repeatable Requests Version 1.0]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'repeatability-result' =>
  array(
    'Field Name' => 'Repeatability-Result',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Repeatable Requests Version 1.0]; [OASIS]; [Chet_Ensign]',
    'Comments' => '',
    'Active' => true,
  ),
  'replay-nonce' =>
  array(
    'Field Name' => 'Replay-Nonce',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8555, Section 6.5.1: Automatic Certificate Management Environment (ACME)]',
    'Comments' => '',
    'Active' => true,
  ),
  'reporting-endpoints' =>
  array(
    'Field Name' => 'Reporting-Endpoints',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Reporting API]',
    'Comments' => '',
    'Active' => true,
  ),
  'repr-digest' =>
  array(
    'Field Name' => 'Repr-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9530, Section 3: Digest Fields]',
    'Comments' => '',
    'Active' => true,
  ),
  'retry-after' =>
  array(
    'Field Name' => 'Retry-After',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.2.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'safe' =>
  array(
    'Field Name' => 'Safe',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2310: The Safe Response Header Field]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'schedule-reply' =>
  array(
    'Field Name' => 'Schedule-Reply',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6638: Scheduling Extensions to CalDAV]',
    'Comments' => '',
    'Active' => true,
  ),
  'schedule-tag' =>
  array(
    'Field Name' => 'Schedule-Tag',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6338: Scheduling Extensions to CalDAV]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-fetch-dest' =>
  array(
    'Field Name' => 'Sec-Fetch-Dest',
    'Status' => 'Permanent',
    'Structured Type' => 'Item',
    'Reference' => '[https://www.w3.org/TR/fetch-metadata/#sec-fetch-dest-header]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-fetch-mode' =>
  array(
    'Field Name' => 'Sec-Fetch-Mode',
    'Status' => 'Permanent',
    'Structured Type' => 'Item',
    'Reference' => '[https://www.w3.org/TR/fetch-metadata/#sec-fetch-mode-header]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-fetch-site' =>
  array(
    'Field Name' => 'Sec-Fetch-Site',
    'Status' => 'Permanent',
    'Structured Type' => 'Item',
    'Reference' => '[https://www.w3.org/TR/fetch-metadata/#sec-fetch-site-header]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-fetch-storage-access' =>
  array(
    'Field Name' => 'Sec-Fetch-Storage-Access',
    'Status' => 'provisional',
    'Structured Type' => 'Token',
    'Reference' => '[https://privacycg.github.io/storage-access-headers]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-fetch-user' =>
  array(
    'Field Name' => 'Sec-Fetch-User',
    'Status' => 'Permanent',
    'Structured Type' => 'Item',
    'Reference' => '[https://www.w3.org/TR/fetch-metadata/#sec-fetch-user-header]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-gpc' =>
  array(
    'Field Name' => 'Sec-GPC',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Global Privacy Control (GPC)]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-purpose' =>
  array(
    'Field Name' => 'Sec-Purpose',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => 'Intended to replace the (not registered) Purpose and x-moz headers.',
    'Active' => true,
  ),
  'sec-token-binding' =>
  array(
    'Field Name' => 'Sec-Token-Binding',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8473: Token Binding over HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-websocket-accept' =>
  array(
    'Field Name' => 'Sec-WebSocket-Accept',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6455: The WebSocket Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-websocket-extensions' =>
  array(
    'Field Name' => 'Sec-WebSocket-Extensions',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6455: The WebSocket Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-websocket-key' =>
  array(
    'Field Name' => 'Sec-WebSocket-Key',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6455: The WebSocket Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-websocket-protocol' =>
  array(
    'Field Name' => 'Sec-WebSocket-Protocol',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6455: The WebSocket Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'sec-websocket-version' =>
  array(
    'Field Name' => 'Sec-WebSocket-Version',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6455: The WebSocket Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'security-scheme' =>
  array(
    'Field Name' => 'Security-Scheme',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2660: The Secure HyperText Transfer Protocol]',
    'Comments' => '[Status change of HTTP experiments to Historic]',
    'Active' => true,
  ),
  'server' =>
  array(
    'Field Name' => 'Server',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.2.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'server-timing' =>
  array(
    'Field Name' => 'Server-Timing',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Server Timing]',
    'Comments' => '',
    'Active' => true,
  ),
  'set-cookie' =>
  array(
    'Field Name' => 'Set-Cookie',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC-ietf-httpbis-rfc6265bis-22, Section 5.8.1: Cookies: HTTP State Management Mechanism]',
    'Comments' => '',
    'Active' => true,
  ),
  'set-cookie2' =>
  array(
    'Field Name' => 'Set-Cookie2',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2965: HTTP State Management Mechanism]',
    'Comments' => 'Obsoleted by [RFC 6265: HTTP State Management Mechanism]',
    'Active' => true,
  ),
  'set-txn' =>
  array(
    'Field Name' => 'Set-Txn',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9967, Section 3: SCIM Profile for Security Event Tokens]',
    'Comments' => '',
    'Active' => true,
  ),
  'setprofile' =>
  array(
    'Field Name' => 'SetProfile',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[Implementation of OPS Over HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'signature' =>
  array(
    'Field Name' => 'Signature',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9421, Section 4.2: HTTP Message Signatures]',
    'Comments' => '',
    'Active' => true,
  ),
  'signature-input' =>
  array(
    'Field Name' => 'Signature-Input',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9421, Section 4.1: HTTP Message Signatures]',
    'Comments' => '',
    'Active' => true,
  ),
  'slug' =>
  array(
    'Field Name' => 'SLUG',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 5023: The Atom Publishing Protocol]',
    'Comments' => '',
    'Active' => true,
  ),
  'soapaction' =>
  array(
    'Field Name' => 'SoapAction',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Simple Object Access Protocol (SOAP) 1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'status-uri' =>
  array(
    'Field Name' => 'Status-URI',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2518: HTTP Extensions for Distributed Authoring -- WEBDAV]',
    'Comments' => '',
    'Active' => true,
  ),
  'strict-transport-security' =>
  array(
    'Field Name' => 'Strict-Transport-Security',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 6797: HTTP Strict Transport Security (HSTS)]',
    'Comments' => '',
    'Active' => true,
  ),
  'sunset' =>
  array(
    'Field Name' => 'Sunset',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8594: The Sunset HTTP Header Field]',
    'Comments' => '',
    'Active' => true,
  ),
  'surrogate-capability' =>
  array(
    'Field Name' => 'Surrogate-Capability',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Edge Architecture Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'surrogate-control' =>
  array(
    'Field Name' => 'Surrogate-Control',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Edge Architecture Specification]',
    'Comments' => '',
    'Active' => true,
  ),
  'tcn' =>
  array(
    'Field Name' => 'TCN',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2295: Transparent Content Negotiation in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'te' =>
  array(
    'Field Name' => 'TE',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.1.4: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'timeout' =>
  array(
    'Field Name' => 'Timeout',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 4918: HTTP Extensions for Web Distributed Authoring and Versioning (WebDAV)]',
    'Comments' => '',
    'Active' => true,
  ),
  'timing-allow-origin' =>
  array(
    'Field Name' => 'Timing-Allow-Origin',
    'Status' => 'provisional',
    'Structured Type' => '',
    'Reference' => '[Resource Timing Level 1]',
    'Comments' => '',
    'Active' => true,
  ),
  'topic' =>
  array(
    'Field Name' => 'Topic',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8030, Section 5.4: Generic Event Delivery Using HTTP Push]',
    'Comments' => '',
    'Active' => true,
  ),
  'traceparent' =>
  array(
    'Field Name' => 'Traceparent',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Trace Context]',
    'Comments' => '',
    'Active' => true,
  ),
  'tracestate' =>
  array(
    'Field Name' => 'Tracestate',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Trace Context]',
    'Comments' => '',
    'Active' => true,
  ),
  'trailer' =>
  array(
    'Field Name' => 'Trailer',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 6.6.2: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'transfer-encoding' =>
  array(
    'Field Name' => 'Transfer-Encoding',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9112, Section 6.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'ttl' =>
  array(
    'Field Name' => 'TTL',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8030, Section 5.2: Generic Event Delivery Using HTTP Push]',
    'Comments' => '',
    'Active' => true,
  ),
  'unencoded-digest' =>
  array(
    'Field Name' => 'Unencoded-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC-ietf-httpbis-unencoded-digest-05, Section 3: HTTP Unencoded Digest]',
    'Comments' => '',
    'Active' => true,
  ),
  'upgrade' =>
  array(
    'Field Name' => 'Upgrade',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 7.8: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'urgency' =>
  array(
    'Field Name' => 'Urgency',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 8030, Section 5.3: Generic Event Delivery Using HTTP Push]',
    'Comments' => '',
    'Active' => true,
  ),
  'uri' =>
  array(
    'Field Name' => 'URI',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1]',
    'Comments' => '',
    'Active' => true,
  ),
  'use-as-dictionary' =>
  array(
    'Field Name' => 'Use-As-Dictionary',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9842, Section 2.1: Compression Dictionary Transport]',
    'Comments' => '',
    'Active' => true,
  ),
  'user-agent' =>
  array(
    'Field Name' => 'User-Agent',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 10.1.5: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'variant-vary' =>
  array(
    'Field Name' => 'Variant-Vary',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 2295: Transparent Content Negotiation in HTTP]',
    'Comments' => '',
    'Active' => true,
  ),
  'vary' =>
  array(
    'Field Name' => 'Vary',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 12.5.5: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'via' =>
  array(
    'Field Name' => 'Via',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 7.6.3: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'want-content-digest' =>
  array(
    'Field Name' => 'Want-Content-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9530, Section 4: Digest Fields]',
    'Comments' => '',
    'Active' => true,
  ),
  'want-digest' =>
  array(
    'Field Name' => 'Want-Digest',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 3230: Instance Digests in HTTP]',
    'Comments' => 'Obsoleted by [RFC 9530, Section 1.3: Digest Fields]',
    'Active' => true,
  ),
  'want-repr-digest' =>
  array(
    'Field Name' => 'Want-Repr-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC 9530, Section 4: Digest Fields]',
    'Comments' => '',
    'Active' => true,
  ),
  'want-unencoded-digest' =>
  array(
    'Field Name' => 'Want-Unencoded-Digest',
    'Status' => 'permanent',
    'Structured Type' => 'Dictionary',
    'Reference' => '[RFC-ietf-httpbis-unencoded-digest-05, Section 4: HTTP Unencoded Digest]',
    'Comments' => '',
    'Active' => true,
  ),
  'warning' =>
  array(
    'Field Name' => 'Warning',
    'Status' => 'obsoleted',
    'Structured Type' => '',
    'Reference' => '[RFC 9111, Section 5.5: HTTP Caching]',
    'Comments' => '',
    'Active' => true,
  ),
  'www-authenticate' =>
  array(
    'Field Name' => 'WWW-Authenticate',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[RFC 9110, Section 11.6.1: HTTP Semantics]',
    'Comments' => '',
    'Active' => true,
  ),
  'x-content-type-options' =>
  array(
    'Field Name' => 'X-Content-Type-Options',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[Fetch]',
    'Comments' => '',
    'Active' => true,
  ),
  'x-frame-options' =>
  array(
    'Field Name' => 'X-Frame-Options',
    'Status' => 'permanent',
    'Structured Type' => '',
    'Reference' => '[HTML]',
    'Comments' => '',
    'Active' => true,
  ),
);
