/*!
 * (C) PAQT.com B.V. https://paqt.com - MIT License
 */
/*!
 * (C) PAQT.com B.V. https://paqt.com - MIT License
 */
function t(t,o,e="vertical",a="smooth"){const h=function(t,o){return{top:Math.round(t.getBoundingClientRect().top-o.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-o.getBoundingClientRect().left)}}(t,o),r=h.top+o.scrollTop,i=h.left+o.scrollLeft,n=o.scrollLeft+o.offsetWidth,b=o.scrollTop,l=o.scrollTop+o.offsetHeight;"horizontal"!==e&&"both"!==e||(i<o.scrollLeft?o.scrollTo({left:i,behavior:a}):i+t.clientWidth>n&&o.scrollTo({left:i-o.offsetWidth+t.clientWidth,behavior:a})),"vertical"!==e&&"both"!==e||(r<b?o.scrollTo({top:r,behavior:a}):r+t.clientHeight>l&&o.scrollTo({top:r-o.offsetHeight+t.clientHeight,behavior:a}))}export{t as s}