const o=/^(\/(?<lang>en))?(?<path>.*)/i;function r(a){let{lang:e,path:c}=a?.pathname?.match(o)?.groups||{};const h=e==="en"?"en":"ru",n=c||"/";let t="";try{t=a?.search||""}catch{}const g=n+t;return{lang:h,pathname:n,canonicalUrl:g}}export{r as g};
//# sourceMappingURL=CmMtpYpk.js.map
