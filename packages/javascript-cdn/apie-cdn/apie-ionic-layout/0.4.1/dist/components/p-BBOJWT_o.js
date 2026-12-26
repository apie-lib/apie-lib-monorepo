import{i as o,w as s}from"./p-7zd-DfzP.js";import{a as t,s as r}from"./p-CCj7pRzZ.js";import{d as a}from"./p-ChiBvEjv.js";
/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const i=()=>{const i=window;i.addEventListener("statusTap",(()=>{o((()=>{const o=document.elementFromPoint(i.innerWidth/2,i.innerHeight/2);if(!o)return;const n=t(o);n&&new Promise((o=>a(n,o))).then((()=>{s((async()=>{n.style.setProperty("--overflow","hidden"),await r(n,300),n.style.removeProperty("--overflow")}))}))}))}))};export{i as startStatusTap}