/* icons.js — 自动生成，勿手改。运行 node tools/build-icons.mjs 重建。
   Source: pixelarticons (MIT, Gerrit Halfmann) — https://github.com/halfmage/pixelarticons
   Grid: 24 × 24, 2px blocks, one block = one screen pixel at 2×.
   规则：默认 base 变体；仅 calendar-sharp 为源无 base 版的例外并在此登记。
   禁止自绘、禁止混入其他图标集、找不到就不加那颗钮。 */
const UI_ICON_PATHS = {
  "calendar-sharp": [
    "M3 4h18v2H3zm0 16h18v2H3zm0-10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z"
  ],
  "sofa": [
    "M5 3h14v2H5zM3 5h2v3H3zM1 8h6v2H1zm0 2h2v7H1zm2 7h18v2H3zm18-7h2v7h-2zm-4-2h6v2h-6zm0 2h2v2h-2zM7 12h10v2H7zm-2-2h2v2H5zm6-5h2v7h-2zm8 0h2v3h-2zm0 14h2v2h-2zM3 19h2v2H3z"
  ],
  "images": [
    "M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"
  ],
  "smile": [
    "M6 20h12v2H6zM6 2h12v2H6zm12 2h2v2h-2zM4 4h2v2H4zm0 14h2v2H4zm14 0h2v2h-2zM2 6h2v12H2zm18 0h2v12h-2zM7 13h2v2H7zm2 2h6v2H9zm6-2h2v2h-2zM8 8h2v2H8zm6 0h2v2h-2z"
  ],
  "info-box": [
    "M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-9 5h2V7h-2zm0 8h2v-6h-2z"
  ],
  "undo": [
    "M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"
  ],
  "plus": [
    "M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"
  ],
  "minus": [
    "M4 11h16v2H4z"
  ],
  "close": [
    "M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"
  ],
  "flag": [
    "M4 2h2v20H4z",
    "M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"
  ],
  "moon": [
    "M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"
  ],
  "sun": [
    "M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z"
  ],
  "arrow-down": [
    "M11 4h2v12h2v2h-2v2h-2v-2H9v-2h2V4zM7 14v2h2v-2H7zm0 0v-2H5v2h2zm10 0v2h-2v-2h2zm0 0v-2h2v2h-2z"
  ],
  "arrow-up": [
    "M11 20h2V8h2V6h-2V4h-2v2H9v2h2v12zM7 10V8h2v2H7zm0 0v2H5v-2h2zm10 0V8h-2v2h2zm0 0v2h2v-2h-2z"
  ],
  "chevron-right": [
    "M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"
  ],
  "check": [
    "M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"
  ],
  "home": [
    "M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z"
  ],
  "gallery-thumbnails": [
    "M4 2h16v2H4zM2 4h2v12H2zm2 12h16v2H4zM20 4h2v12h-2zM3 20h3v2H3zm5 0h3v2H8zm5 0h3v2h-3zm5 0h3v2h-3z"
  ],
  "table": [
    "M2 3h20v18H2V3zm2 4v5h7V7H4zm9 0v5h7V7h-7zm7 7h-7v5h7v-5zm-9 5v-5H4v5h7z"
  ],
  "box": [
    "M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z",
    "M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"
  ],
  "frame": [
    "M7 5h10V2h2v3h3v2h-3v10h3v2h-3v3h-2v-3H7v3H5v-3H2v-2h3V7H2V5h3V2h2v3Zm0 12h10V7H7v10Z"
  ],
  "book": [
    "M8 2h12v20H4V2h4zm4 8h-2v2H8V4H6v16h12V4h-4v8h-2v-2z"
  ],
  "image": [
    "M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z",
    "M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"
  ],
  "package": [
    "M10 20h4v2h-4zm0-16h4V2h-4zm0 6h4v2h-4zm4 8h4v2h-4zm0-12h4V4h-4zm0 2h4v2h-4zm4 8h4v2h-4zm0-8h4V6h-4zM6 18h4v2H6zM6 6h4V4H6zm0 2h4v2H6zm-4 8h4v2H2zm0-8h4V6H2z",
    "M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2zm-2-6h4v2h-4z"
  ],
  "archive": [
    "M3 2h18v2H3zm0 5h18v2H3zM1 4h2v3H1zm20 0h2v3h-2zm-2 5h2v11h-2zM3 9h2v11H3zm2 11h14v2H5zm4-9h6v2H9z"
  ],
  "monitor": [
    "M4 2h16v2H4zm0 14h16v2H4zM2 4h2v12H2zm18 0h2v12h-2zm-9 14h2v2h-2zm-3 2h8v2H8z"
  ],
  "grid": [
    "M2 2h20v20H2V2zm2 2v4h4V4H4zm6 0v4h4V4h-4zm6 0v4h4V4h-4zm4 6h-4v4h4v-4zm0 6h-4v4h4v-4zm-6 4v-4h-4v4h4zm-6 0v-4H4v4h4zm-4-6h4v-4H4v4zm6-4v4h4v-4h-4z"
  ],
  "copy": [
    "M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"
  ],
  "languages": [
    "M7 2h4v2H7zM2 5h14v2H2zm9 2h2v2h-2zM9 9h2v2H9zm-2 2h2v2H7zM5 9h2v2H5zm4 4h2v2H9zm-4 0h2v2H5zm8 2h2v7h-2zm2-2h5v2h-5zm5 2h2v7h-2zm-5 2h5v2h-5z"
  ],
  "download": [
    "M21 15v4h-2v-4zm-2 4v2H5v-2zM5 15v4H3v-4zm8-12v14h-2V3z",
    "M7 11v2h10v-2zm2 2v2h2v-2zm4 0v2h2v-2z",
    "M15 11v2h2v-2z"
  ],
  "circle-info": [
    "M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V6H4V18ZM22 18H20V6H22V18ZM13 17H11V11H13V17ZM13 9H11V7H13V9ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z"
  ]
};
const UI_ICON_REGISTRY = {
  "calendar-sharp": {
    "variant": "sharp",
    "fallback": false
  },
  "sofa": {
    "variant": "base",
    "fallback": true
  },
  "images": {
    "variant": "base",
    "fallback": true
  },
  "smile": {
    "variant": "base",
    "fallback": true
  },
  "info-box": {
    "variant": "base",
    "fallback": true
  },
  "undo": {
    "variant": "base",
    "fallback": true
  },
  "plus": {
    "variant": "base",
    "fallback": true
  },
  "minus": {
    "variant": "base",
    "fallback": true
  },
  "close": {
    "variant": "base",
    "fallback": true
  },
  "flag": {
    "variant": "base",
    "fallback": true
  },
  "moon": {
    "variant": "base",
    "fallback": true
  },
  "sun": {
    "variant": "base",
    "fallback": true
  },
  "arrow-down": {
    "variant": "base",
    "fallback": true
  },
  "arrow-up": {
    "variant": "base",
    "fallback": true
  },
  "chevron-right": {
    "variant": "base",
    "fallback": true
  },
  "check": {
    "variant": "base",
    "fallback": true
  },
  "home": {
    "variant": "base",
    "fallback": true
  },
  "gallery-thumbnails": {
    "variant": "base",
    "fallback": true
  },
  "table": {
    "variant": "base",
    "fallback": true
  },
  "box": {
    "variant": "base",
    "fallback": true
  },
  "frame": {
    "variant": "base",
    "fallback": true
  },
  "book": {
    "variant": "base",
    "fallback": true
  },
  "image": {
    "variant": "base",
    "fallback": true
  },
  "package": {
    "variant": "base",
    "fallback": true
  },
  "archive": {
    "variant": "base",
    "fallback": true
  },
  "monitor": {
    "variant": "base",
    "fallback": true
  },
  "grid": {
    "variant": "base",
    "fallback": true
  },
  "copy": {
    "variant": "base",
    "fallback": true
  },
  "languages": {
    "variant": "base",
    "fallback": true
  },
  "download": {
    "variant": "base",
    "fallback": true
  },
  "circle-info": {
    "variant": "base",
    "fallback": true
  }
};

function uiIcon(name){
  const ds = UI_ICON_PATHS[name];
  if (!ds) return '';
  return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" shape-rendering="crispEdges">' +
    ds.map((d) => '<path fill="currentColor" d="' + d + '"/>').join('') + '</svg>';
}
function uiGlyph(name){
  const svg = uiIcon(name);
  return svg ? '<span class="glyph">' + svg + '</span>' : '';
}
/* 多选标记：pixelarticons 的 check（24 网格像素勾）。单选仍用 8×8 方块。 */
function uiCheck(){ return uiIcon('check'); }

if (typeof window !== 'undefined') {
  window.UI_ICONS = UI_ICON_PATHS;
  window.UI_ICON_REGISTRY = UI_ICON_REGISTRY;
  window.uiIcon = uiIcon; window.uiGlyph = uiGlyph; window.uiCheck = uiCheck;
  // 兼容旧调用点，名字仍走同一张表；不在表里的返回空，调用方不得兜底自绘。
  window.mhIcon = uiIcon; window.mhGlyph = uiGlyph; window.mhCheck = uiCheck;
}
