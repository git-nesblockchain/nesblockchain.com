/* Compatibility loader for older pages. */
(()=>{if(customElements.get("denet-header"))return;const base=new URL("./denet/",document.currentScript.src);const a=document.createElement("script");a.src=new URL("config.js",base);a.onload=a.onerror=()=>{const b=document.createElement("script");b.src=new URL("header.js",base);document.head.append(b);};document.head.append(a);})();
