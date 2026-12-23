import{f as o,w as s}from"./p-DbNvqFqw.js";import{f as t,s as r}from"./p-BlwXmRw5.js";import{c as n}from"./p-CYcxG1V-.js";import"./p-nezZJyxV.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const a=()=>{const a=window;a.addEventListener("statusTap",(()=>{o((()=>{const o=document.elementFromPoint(a.innerWidth/2,a.innerHeight/2);if(!o)return;const m=t(o);m&&new Promise((o=>n(m,o))).then((()=>{s((async()=>{m.style.setProperty("--overflow","hidden"),await r(m,300),m.style.removeProperty("--overflow")}))}))}))}))};export{a as startStatusTap}