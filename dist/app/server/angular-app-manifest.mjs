
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 40735, hash: "1a252993bf3e16598869a8664e8a8d339d9ebceb53067832495d4fc9aa343137", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 31855, hash: "1e36a973eaac7ee6beaa1e3ec99c70c13cbd26275af2e96e7dda1181e48b3405", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "index.html": {size: 122629, hash: "2a98a5cf36f1ce4f047c3ca95acb93adde1df1312bb5f99fb0ca20d137403d78", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "styles-PEMSC4KG.css": {size: 47413, hash: "2JF+o1XEDKw", text: () => import("./assets-chunks/styles-PEMSC4KG_css.mjs").then(m => m.default)}
  },
};
