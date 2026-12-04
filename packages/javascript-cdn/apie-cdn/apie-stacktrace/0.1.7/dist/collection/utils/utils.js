export function getFileContents(fileName) {
    for (const templateElm of document.querySelectorAll('template')) {
        if (templateElm.getAttribute('type') === 'apie/stacktrace-source' && templateElm.id === fileName) {
            const divElement = document.createElement('div');
            divElement.appendChild(templateElm.cloneNode(true));
            var el = document.createElement('div');
            return String(templateElm.innerHTML).replace(/\&[#0-9a-z]+;/gi, function (enc) {
                el.innerHTML = enc;
                return el.innerText;
            });
        }
    }
    return null;
}
//# sourceMappingURL=utils.js.map
