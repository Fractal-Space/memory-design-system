/* icons.js — 自动生成，勿手改。运行 node tools/build-icons.mjs 重建。
   Source: pixelarticons (MIT, Gerrit Halfmann) — https://github.com/halfmage/pixelarticons
   Grid: 24 × 24, 2px blocks, one block = one screen pixel at 2×.
   一套两个字重：outline（源 *-solid 之外的全部）与 filled（源 *-solid）。源里没有 solid 的图标
   只有 outline —— 不补画、不近似、不混入其他图标集。
   127 个图标，其中 29 个有 filled。 */
const UI_ICON_PATHS = {
  "album": {
    "outline": [
      "M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 0h2v8h-2zm-4 0h2v8h-2z",
      "M14 3h2v7h-2z"
    ],
    "filled": []
  },
  "archive": {
    "outline": [
      "M3 2h18v2H3zm0 5h18v2H3zM1 4h2v3H1zm20 0h2v3h-2zm-2 5h2v11h-2zM3 9h2v11H3zm2 11h14v2H5zm4-9h6v2H9z"
    ],
    "filled": []
  },
  "arrow-down": {
    "outline": [
      "M11 4h2v12h2v2h-2v2h-2v-2H9v-2h2V4zM7 14v2h2v-2H7zm0 0v-2H5v2h2zm10 0v2h-2v-2h2zm0 0v-2h2v2h-2z"
    ],
    "filled": []
  },
  "arrow-left": {
    "outline": [
      "M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z",
      "M10 15V7H8v8zm2 2V5h-2v12z"
    ],
    "filled": []
  },
  "arrow-right": {
    "outline": [
      "M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z",
      "M14 15V7h2v8zm-2 2V5h2v12z"
    ],
    "filled": []
  },
  "arrow-up": {
    "outline": [
      "M11 20h2V8h2V6h-2V4h-2v2H9v2h2v12zM7 10V8h2v2H7zm0 0v2H5v-2h2zm10 0V8h-2v2h2zm0 0v2h2v-2h-2z"
    ],
    "filled": []
  },
  "avatar-circle": {
    "outline": [
      "M6 2h12v2H6zm0 18h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zM6 18h2v2H6zm10 0h2v2h-2zm2-14h2v2h-2zM4 4h2v2H4zm0 14h2v2H4zm14 0h2v2h-2zM8 16h8v2H8zm2-4h4v2h-4zM8 8h2v4H8zm2-2h4v2h-4zm4 2h2v4h-2z"
    ],
    "filled": []
  },
  "battery": {
    "outline": [
      "M4 5h14v2H4zm0 12h14v2H4zM2 7h2v10H2zm16-2h2v14h-2zm2 4h2v6h-2z"
    ],
    "filled": []
  },
  "bell": {
    "outline": [
      "M9 2h6v2H9zM7 4h2v2H7zm8 0h2v2h-2zM5 6h2v7H5zm12 0h2v7h-2zM3 13h2v4H3zm16 0h2v4h-2z",
      "M3 15h18v2H3zm5 3h2v2H8zm6 0h2v2h-2zm-4 2h4v2h-4z"
    ],
    "filled": []
  },
  "book": {
    "outline": [
      "M8 2h12v20H4V2h4zm4 8h-2v2H8V4H6v16h12V4h-4v8h-2v-2z"
    ],
    "filled": []
  },
  "book-open": {
    "outline": [
      "M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"
    ],
    "filled": []
  },
  "bookmark": {
    "outline": [
      "M6 2h12v2H6zM4 4h2v18H4zm14 0h2v18h-2zm-2 16h2v2h-2zm-2-2h2v2h-2zm-8 2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4z"
    ],
    "filled": []
  },
  "box": {
    "outline": [
      "M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z",
      "M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"
    ],
    "filled": []
  },
  "bulletlist": {
    "outline": [
      "M10 5h12v2H10zm0 4h8v2h-8zm0 4h12v2H10zm0 4h8v2h-8zm-4-6H4V9h2v2ZM4 9H2V7h2v2Zm4 0H6V7h2v2ZM6 7H4V5h2v2Zm-2 6h2v2H4zm0 4h2v2H4zm-2 0v-2h2v2zm4 0v-2h2v2z"
    ],
    "filled": []
  },
  "calendar": {
    "outline": [
      "M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z"
    ],
    "filled": []
  },
  "calendar-sharp": {
    "outline": [
      "M3 4h18v2H3zm0 16h18v2H3zm0-10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z"
    ],
    "filled": []
  },
  "camera": {
    "outline": [
      "M4 5h4v2H4zm4-2h8v2H8zm8 2h4v2h-4zM2 7h2v12H2zm2 12h16v2H4zM20 7h2v12h-2zM10 8h4v2h-4zm0 6h4v2h-4zm-2-4h2v4H8zm6 0h2v4h-2z"
    ],
    "filled": []
  },
  "chart-bar-big": {
    "outline": [
      "M4 20h18v2H4zM2 2h2v18H2zm16 11v3h-2v-3zM8 13v3H6v-3zm8-2v2H8v-2zm0 5v2H8v-2zm4-12v3h-2V4zM8 4v3H6V4zm10-2v2H8V2zm0 5v2H8V7z"
    ],
    "filled": []
  },
  "check": {
    "outline": [
      "M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"
    ],
    "filled": []
  },
  "check-double": {
    "outline": [
      "M7 18H5v-2h2v2Zm6 0h-2v-2h2v2Zm-8-2H3v-2h2v2Zm4 0H7v-2h2v2Zm6-2v2h-2v-2h2ZM3 14H1v-2h2v2Zm8 0H9v-2h2v2Zm6 0h-2v-2h2v2Zm-4-2h-2v-2h2v2Zm6 0h-2v-2h2v2Zm-4-2h-2V8h2v2Zm6 0h-2V8h2v2Zm-4-2h-2V6h2v2Zm6 0h-2V6h2v2Z"
    ],
    "filled": []
  },
  "chevron-down": {
    "outline": [
      "M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"
    ],
    "filled": []
  },
  "chevron-left": {
    "outline": [
      "M8 13v-2h2v2H8Zm2-2V9h2v2h-2Zm0 4v-2h2v2h-2Zm2-6V7h2v2h-2Zm0 8v-2h2v2h-2Zm2-10V5h2v2h-2Zm0 12v-2h2v2h-2Z"
    ],
    "filled": []
  },
  "chevron-right": {
    "outline": [
      "M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"
    ],
    "filled": []
  },
  "chevron-up": {
    "outline": [
      "M13 8h-2v2h2V8Zm-2 2H9v2h2v-2Zm4 0h-2v2h2v-2Zm-6 2H7v2h2v-2Zm8 0h-2v2h2v-2ZM7 14H5v2h2v-2Zm12 0h-2v2h2v-2Z"
    ],
    "filled": []
  },
  "circle-info": {
    "outline": [
      "M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V6H4V18ZM22 18H20V6H22V18ZM13 17H11V11H13V17ZM13 9H11V7H13V9ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z"
    ],
    "filled": [
      "M18 4H20V6H22V18H20V20H18V22H6V20H4V18H2V6H4V4H6V2H18V4ZM11 17H13V11H11V17ZM11 9H13V7H11V9Z"
    ]
  },
  "circle-question": {
    "outline": [
      "M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V6H4V18ZM13 18H11V16H13V18ZM22 18H20V6H22V18ZM15 13H13V15H11V11H15V13ZM17 11H15V8H17V11ZM9 10H7V8H9V10ZM15 8H9V6H15V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z"
    ],
    "filled": [
      "M18 4H20V6H22V18H20V20H18V22H6V20H4V18H2V6H4V4H6V2H18V4ZM11 18H13V16H11V18ZM11 15H13V13H15V11H11V15ZM15 11H17V8H15V11ZM7 10H9V8H7V10ZM9 8H15V6H9V8Z"
    ]
  },
  "clipboard": {
    "outline": [
      "M4 6h2v14H4zm2 14h12v2H6zM18 6h2v14h-2zM6 4h2v2H6zm10 0h2v2h-2zm-6-2h4v2h-4zm0 4h4v2h-4zM8 2h2v6H8zm6 0h2v6h-2z"
    ],
    "filled": []
  },
  "clock": {
    "outline": [
      "M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"
    ],
    "filled": []
  },
  "close": {
    "outline": [
      "M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"
    ],
    "filled": []
  },
  "cloud": {
    "outline": [
      "M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6Z",
      "M20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z"
    ],
    "filled": []
  },
  "compass": {
    "outline": [
      "M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM10 16H12V18H10V19H8V10H10V16ZM4 18H2V6H4V18ZM22 18H20V6H22V18ZM14 16H12V14H14V16ZM16 14H14V8H12V6H14V5H16V14ZM13 13H11V11H13V13ZM12 10H10V8H12V10ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z"
    ],
    "filled": [
      "M18 4H20V6H22V18H20V20H18V22H6V20H4V18H2V6H4V4H6V2H18V4ZM14 6H12V8H10V10H8V19H10V18H12V16H14V14H16V5H14V6ZM13 13H11V11H13V13Z"
    ]
  },
  "copy": {
    "outline": [
      "M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"
    ],
    "filled": []
  },
  "credit-card": {
    "outline": [
      "M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"
    ],
    "filled": []
  },
  "cross": {
    "outline": [
      "M14 22h-4v-2h4v2Zm-4-2H8v-4H4v-2h6v6Zm10-4h-4v4h-2v-6h6v2ZM4 14H2v-4h2v4Zm18 0h-2v-4h2v4Zm-12-4H4V8h4V4h2v6Zm6-2h4v2h-6V4h2v4Zm-2-4h-4V2h4v2Z"
    ],
    "filled": [
      "M14 4h2v4h4v2h2v4h-2v2h-4v4h-2v2h-4v-2H8v-4H4v-2H2v-4h2V8h4V4h2V2h4v2Z"
    ]
  },
  "download": {
    "outline": [
      "M21 15v4h-2v-4zm-2 4v2H5v-2zM5 15v4H3v-4zm8-12v14h-2V3z",
      "M7 11v2h10v-2zm2 2v2h2v-2zm4 0v2h2v-2z",
      "M15 11v2h2v-2z"
    ],
    "filled": []
  },
  "drag-and-drop": {
    "outline": [
      "M11 21H9v-2h2v2Zm10 0h-2v-2h2v2ZM9 19H7V9h2v10Zm10-4h-2v2h-2v2h-2v-6h6v2Zm0 4h-2v-2h2v2ZM5 17H3v-2h2v2Zm0-4H3v-2h2v2Zm16-2h-2V9h2v2ZM5 9H3V7h2v2Zm14 0H9V7h10v2ZM5 5H3V3h2v2Zm4 0H7V3h2v2Zm4 0h-2V3h2v2Zm4 0h-2V3h2v2Z"
    ],
    "filled": [
      "M19 9h2v2H11v10H9v-2H7V9h2V7h10v2Zm2 12h-2v-2h2v2Zm-2-6h-2v2h-2v2h-2v-6h6v2Zm0 4h-2v-2h2v2ZM5 17H3v-2h2v2Zm0-4H3v-2h2v2Zm0-4H3V7h2v2Zm0-4H3V3h2v2Zm4 0H7V3h2v2Zm4 0h-2V3h2v2Zm4 0h-2V3h2v2Z"
    ]
  },
  "eraser": {
    "outline": [
      "M15 18h6v2H7v-2h6v-2h2v2Zm-8 0H5v-2h2v2Zm-2-2H3v-2h2v2Zm12 0h-2v-2h2v2ZM7 14H5v-2h2v2Zm8 0h-2v-2h2v2Zm4 0h-2v-2h2v2ZM9 12H7v-2h2v2Zm4 0h-2v-2h2v2Zm8 0h-2v-2h2v2Zm-10-2H9V8h2v2Zm8 0h-2V8h2v2Zm-6-2h-2V6h2v2Zm4 0h-2V6h2v2Zm-2-2h-2V4h2v2Z"
    ],
    "filled": [
      "M15 6h2v2h2v2h2v2h-2v2h-4v-2h-2v2h2v4h6v2H7v-2H5v-2H3v-2h2v-2h2v-2h4v2h2v-2h-2V6h2V4h2v2Z"
    ]
  },
  "external-link": {
    "outline": [
      "M11 5H5v2h6V5ZM5 7H3v12h2V7Zm12 12H5v2h12v-2Zm2-6h-2v6h2v-6Zm-8 0H9v2h2v-2Zm2-2h-2v2h2v-2Zm2-2h-2v2h2V9Zm2-2h-2v2h2V7Zm2-2h-2v2h2V5Zm2-2h-2v8h2V3Z",
      "M21 3h-8v2h8V3Z"
    ],
    "filled": []
  },
  "eye": {
    "outline": [
      "M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"
    ],
    "filled": []
  },
  "eye-off": {
    "outline": [
      "M0 10h2v4H0zm24 0h-2v4h2zm-8 0h-2v2h2zm-6 0H8v4h2zM2 8h2v2H2zm0 8h2v-2H2zm20-8h-2v2h2zm0 8h-2v-2h2zM4 6h4v2H4zm0 12h4v-2H4zM20 6h-4v2h4zM10 4h6v2h-6zM8 20h8v-2H8zm4-12h2v2h-2zm-2 6h4v2h-4zM8 8h2v2H8zm2 2h2v4h-2zm2 2h2v2h-2z",
      "M6 6h2v2H6zM4 4h2v2H4zM2 2h2v2H2zm12 12h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"
    ],
    "filled": []
  },
  "file": {
    "outline": [
      "M6 4H4v16h2zm10-2H6v2h10zm4 4h-2v14h2zm-2 14H6v2h12zM16 4h2v2h-2zm-4 0h2v6h-2z",
      "M12 8h6v2h-6z"
    ],
    "filled": []
  },
  "filter": {
    "outline": [
      "M11 20H13V22H9V12H11V20ZM15 20H13V12H15V20ZM9 12H7V10H9V12ZM17 12H15V10H17V12ZM7 10H5V8H7V10ZM19 10H17V8H19V10ZM21 8H19V4H5V8H3V2H21V8Z"
    ],
    "filled": []
  },
  "flag": {
    "outline": [
      "M4 2h2v20H4z",
      "M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"
    ],
    "filled": []
  },
  "folder": {
    "outline": [
      "M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"
    ],
    "filled": []
  },
  "folder-plus": {
    "outline": [
      "M4 4h6v2H4zm0 14h10v2H4zM20 8h2v6h-2zM2 6h2v12H2zm8 0h10v2H10zm12 12v2h-6v-2z",
      "M18 16h2v6h-2z"
    ],
    "filled": []
  },
  "frame": {
    "outline": [
      "M7 5h10V2h2v3h3v2h-3v10h3v2h-3v3h-2v-3H7v3H5v-3H2v-2h3V7H2V5h3V2h2v3Zm0 12h10V7H7v10Z"
    ],
    "filled": []
  },
  "gallery-thumbnails": {
    "outline": [
      "M4 2h16v2H4zM2 4h2v12H2zm2 12h16v2H4zM20 4h2v12h-2zM3 20h3v2H3zm5 0h3v2H8zm5 0h3v2h-3zm5 0h3v2h-3z"
    ],
    "filled": []
  },
  "gear": {
    "outline": [
      "M18 22H13V24H11V22H6V20H18V22ZM4 22H2V20H4V22ZM22 22H20V20H22V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V13H0V11H2V6H4V18ZM8 18H6V16H8V18ZM22 11H24V13H22V18H20V13H16V16H8V8H16V11H20V6H22V11ZM10 10V14H14V10H10ZM8 8H6V6H8V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM4 4H2V2H4V4ZM13 2H18V4H6V2H11V0H13V2ZM22 4H20V2H22V4Z"
    ],
    "filled": [
      "M18 22H13V24H11V22H6V20H18V22ZM4 22H2V20H4V22ZM22 22H20V20H22V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2V13H0V11H2V6H4V18ZM8 18H6V16H8V18ZM22 11H24V13H22V18H20V13H16V16H8V8H16V11H20V6H22V11ZM8 8H6V6H8V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM4 4H2V2H4V4ZM13 2H18V4H6V2H11V0H13V2ZM22 4H20V2H22V4Z"
    ]
  },
  "gift": {
    "outline": [
      "M4 6h16v2H4zM2 8h2v4H2zm2 4h16v2H4zm16-4h2v4h-2zM6 4h2v2H6zm2-2h3v2H8zm3 2h2v2h-2zm2-2h3v2h-3zm3 2h2v2h-2zM4 14h2v6H4zm2 6h12v2H6zm12-6h2v6h-2zm-7-6h2v4h-2zm0 6h2v6h-2z"
    ],
    "filled": []
  },
  "grid": {
    "outline": [
      "M2 2h20v20H2V2zm2 2v4h4V4H4zm6 0v4h4V4h-4zm6 0v4h4V4h-4zm4 6h-4v4h4v-4zm0 6h-4v4h4v-4zm-6 4v-4h-4v4h4zm-6 0v-4H4v4h4zm-4-6h4v-4H4v4zm6-4v4h4v-4h-4z"
    ],
    "filled": []
  },
  "grid-2x2-2": {
    "outline": [
      "M4 2h16v2H4zM2 4h2v16H2zm2 7h16v2H4zm16-7h2v16h-2z",
      "M11 4h2v18h-2z",
      "M4 20h16v2H4z"
    ],
    "filled": []
  },
  "heart": {
    "outline": [
      "M13 22h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 16H5v-2h2v2Zm12 0h-2v-2h2v2ZM5 14H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 12H1V6h2v6Zm20 0h-2V6h2v6ZM13 8h-2V6h2v2ZM5 6H3V4h2v2Zm6 0H9V4h2v2Zm4 0h-2V4h2v2Zm6 0h-2V4h2v2ZM9 4H5V2h4v2Zm10 0h-4V2h4v2Z"
    ],
    "filled": []
  },
  "home": {
    "outline": [
      "M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z"
    ],
    "filled": []
  },
  "hourglass": {
    "outline": [
      "M16 22H8v-2h8v2Zm-8-2H6v-4h2v4Zm10 0h-2v-4h2v4Zm-8-4H8v-2h2v2Zm6 0h-2v-2h2v2Zm-6-6h4v4h-4v-4Zm0 0H8V8h2v2Zm6 0h-2V8h2v2ZM8 8H6V4h2v4Zm10 0h-2V4h2v4Zm-2-4H8V2h8v2Z"
    ],
    "filled": [
      "M10 14v-4H8V8H6V4h2V2h8v2h2v4h-2v2h-2v4h2v2h2v4h-2v2H8v-2H6v-4h2v-2h2Z"
    ]
  },
  "image": {
    "outline": [
      "M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z",
      "M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"
    ],
    "filled": []
  },
  "images": {
    "outline": [
      "M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"
    ],
    "filled": []
  },
  "infinity": {
    "outline": [
      "M8 18H4V16H8V18ZM20 18H16V16H20V18ZM4 16H2V14H4V16ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM22 16H20V14H22V16ZM2 14H0V10H2V14ZM14 14H12V12H14V14ZM24 14H22V10H24V14ZM12 12H10V10H12V12ZM4 10H2V8H4V10ZM10 10H8V8H10V10ZM16 10H14V8H16V10ZM22 10H20V8H22V10ZM8 8H4V6H8V8ZM20 8H16V6H20V8Z"
    ],
    "filled": [
      "M8 18H4V16H8V18ZM20 18H16V16H20V18ZM4 16H2V14H4V16ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM22 16H20V14H22V16ZM2 14H0V10H2V14ZM8 14H4V10H8V14ZM14 14H12V12H14V14ZM20 14H16V10H20V14ZM24 14H22V10H24V14ZM12 12H10V10H12V12ZM4 10H2V8H4V10ZM10 10H8V8H10V10ZM16 10H14V8H16V10ZM22 10H20V8H22V10ZM8 8H4V6H8V8ZM20 8H16V6H20V8Z"
    ]
  },
  "info-box": {
    "outline": [
      "M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-9 5h2V7h-2zm0 8h2v-6h-2z"
    ],
    "filled": []
  },
  "key": {
    "outline": [
      "M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"
    ],
    "filled": [
      "M11 8H13V9H23V14H21V18H19V14H17V16H15V14H13V16H11V18H3V16H1V8H3V6H11V8ZM5 14H9V10H5V14Z"
    ]
  },
  "keyboard": {
    "outline": [
      "M21 21H3v-2h18v2ZM3 19H1V5h2v14Zm20 0h-2V5h2v14Zm-5-2H6v-2h12v2Zm-9-4H7v-2h2v2Zm4 0h-2v-2h2v2Zm4 0h-2v-2h2v2ZM7 9H5V7h2v2Zm4 0H9V7h2v2Zm4 0h-2V7h2v2Zm4 0h-2V7h2v2Zm2-4H3V3h18v2Z"
    ],
    "filled": [
      "M21 5h2v14h-2v2H3v-2H1V5h2V3h18v2ZM6 17h12v-2H6v2Zm1-4h2v-2H7v2Zm4 0h2v-2h-2v2Zm4 0h2v-2h-2v2ZM5 9h2V7H5v2Zm4 0h2V7H9v2Zm4 0h2V7h-2v2Zm4 0h2V7h-2v2Z"
    ]
  },
  "label": {
    "outline": [
      "M16 22h-4v-2h4v2Zm-4-2h-2v-2h2v2Zm6 0h-2v-2h2v2Zm-8-2H8v-2h2v2Zm10 0h-2v-2h2v2ZM8 16H6v-2h2v2Zm14 0h-2v-4h2v4ZM6 14H4v-2h2v2Zm-2-2H2V4h2v8Zm16 0h-2v-2h2v2Zm-2-2h-2V8h2v2ZM8 8H6V6h2v2Zm8 0h-2V6h2v2Zm-2-2h-2V4h2v2Zm-2-2H4V2h8v2Z"
    ],
    "filled": [
      "M12 4h2v2h2v2h2v2h2v2h2v4h-2v2h-2v2h-2v2h-4v-2h-2v-2H8v-2H6v-2H4v-2H2V4h2V2h8v2ZM6 8h2V6H6v2Z"
    ]
  },
  "languages": {
    "outline": [
      "M7 2h4v2H7zM2 5h14v2H2zm9 2h2v2h-2zM9 9h2v2H9zm-2 2h2v2H7zM5 9h2v2H5zm4 4h2v2H9zm-4 0h2v2H5zm8 2h2v7h-2zm2-2h5v2h-5zm5 2h2v7h-2zm-5 2h5v2h-5z"
    ],
    "filled": []
  },
  "laptop": {
    "outline": [
      "M3 18h18v-2h2v4H1v-4h2v2Zm2-4h14V6h2v10H3V6h2v8Zm14-8H5V4h14v2Z"
    ],
    "filled": [
      "M23 16v4H1v-4h22ZM19 6h2v8H3V6h2V4h14v2Z"
    ]
  },
  "layout": {
    "outline": [
      "M20 20H4v-2h4v-8H4v8H2V6h2v2h16V6h2v12h-2v-8H10v8h10v2Zm0-14H4V4h16v2Z"
    ],
    "filled": [
      "M8 20H4v-2H2v-8h6v10Zm14-2h-2v2H10V10h12v8ZM20 6h2v2H2V6h2V4h16v2Z"
    ]
  },
  "lightbulb": {
    "outline": [
      "M9 4h6v2H9zM7 6h2v2H7zm8 0h2v2h-2zm4-2h2v2h-2zm2-2h2v2h-2zM0 10h3v2H0zm21 0h3v2h-3zM3 4h2v2H3zM1 2h2v2H1zm6 12h2v2H7zm8 0h2v2h-2zM5 8h2v6H5zm12 0h2v6h-2zm-8 8h6v2H9zm0 4h6v2H9zm0-2h2v2H9zm4 0h2v2h-2zM11 0h2v3h-2z"
    ],
    "filled": []
  },
  "loader": {
    "outline": [
      "M13 22h-2v-6h2v6Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2ZM9 17H7v-2h2v2Zm8 0h-2v-2h2v2Zm-9-4H2v-2h6v2Zm14 0h-6v-2h6v2ZM9 9H7V7h2v2Zm8 0h-2V7h2v2Zm-4-1h-2V2h2v6ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Z"
    ],
    "filled": []
  },
  "lock": {
    "outline": [
      "M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"
    ],
    "filled": []
  },
  "map": {
    "outline": [
      "M4 20h2v2H2V6h2v14Zm12 0h2v2h-4v-2h-2v-2h2V8h-2V6h4v14Zm-8 0H6v-2h2v2Zm12 0h-2v-2h2v2ZM10 4h2v2h-2v10h2v2H8V4H6V2h4v2Zm12 14h-2V4h-2V2h4v16ZM6 6H4V4h2v2Zm12 0h-2V4h2v2Z"
    ],
    "filled": [
      "M8 20H6v2H2V6h2V4h2V2h2v18Zm14-2h-2v2h-2v2h-2V4h2V2h4v16ZM12 6h2v14h-2v-2h-2V4h2v2Z"
    ]
  },
  "map-pin": {
    "outline": [
      "M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z"
    ],
    "filled": []
  },
  "menu": {
    "outline": [
      "M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"
    ],
    "filled": []
  },
  "message-reply": {
    "outline": [
      "M4 18h2v2H4v2H2V4h2v14Zm6 0H6v-2h4v2Zm6-6h4v2h-4v4h-2v-2h-2v-2h-2v-2h2v-2h2V8h2v4Zm6 4h-2v-2h2v2Zm0-6h-2V4h2v6Zm-2-6H4V2h16v2Z"
    ],
    "filled": [
      "M20 4h2v6h-4V6h-6v2h-2v2H8v6h2v2H6v2H4v2H2V4h2V2h16v2Zm-4 8h4v2h-4v4h-2v-2h-2v-2h-2v-2h2v-2h2V8h2v4Zm6 4h-2v-2h2v2Z"
    ]
  },
  "mic": {
    "outline": [
      "M10 2h4v2h-4zM8 4h2v10H8zm2 10h4v2h-4zm4-10h2v10h-2zM4 10h2v6H4zm2 6h2v2H6zm2 2h8v2H8zm8-2h2v2h-2zm2-6h2v6h-2zm-7 10h2v2h-2z"
    ],
    "filled": []
  },
  "minus": {
    "outline": [
      "M4 11h16v2H4z"
    ],
    "filled": []
  },
  "monitor": {
    "outline": [
      "M4 2h16v2H4zm0 14h16v2H4zM2 4h2v12H2zm18 0h2v12h-2zm-9 14h2v2h-2zm-3 2h8v2H8z"
    ],
    "filled": []
  },
  "moon": {
    "outline": [
      "M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"
    ],
    "filled": []
  },
  "more-horizontal": {
    "outline": [
      "M3 9h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM1 11h2v2H1zm8 0h2v2H9zm8 0h2v2h-2zM3 13h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM5 11h2v2H5zm8 0h2v2h-2zm8 0h2v2h-2z"
    ],
    "filled": []
  },
  "mouse": {
    "outline": [
      "M8 2h8v2H8zm0 20h8v-2H8zM6 4h2v2H6zm0 16h2v-2H6zM16 4h2v2h-2zm0 16h2v-2h-2zM4 6h2v12H4zm14 0h2v12h-2zm-7 0h2v4h-2z"
    ],
    "filled": []
  },
  "mug": {
    "outline": [
      "M16 19H6V17H16V19ZM18 11H20V13H18V17H16V7H6V17H4V5H20V7H18V11ZM22 11H20V7H22V11Z"
    ],
    "filled": [
      "M16 19H6V17H4V5H20V7H18V11H20V13H18V17H16V19ZM22 11H20V7H22V11Z"
    ]
  },
  "music": {
    "outline": [
      "M4 12h4v2H4zm-2 2h2v4H2zm2 4h4v2H4zM8 6h2v12H8zm10 0h2v12h-2zm-6 8h2v4h-2zm2-2h4v2h-4zm0 6h4v2h-4zM10 4h8v2h-8z"
    ],
    "filled": []
  },
  "package": {
    "outline": [
      "M10 20h4v2h-4zm0-16h4V2h-4zm0 6h4v2h-4zm4 8h4v2h-4zm0-12h4V4h-4zm0 2h4v2h-4zm4 8h4v2h-4zm0-8h4V6h-4zM6 18h4v2H6zM6 6h4V4H6zm0 2h4v2H6zm-4 8h4v2H2zm0-8h4V6H2z",
      "M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2zm-2-6h4v2h-4z"
    ],
    "filled": []
  },
  "pause": {
    "outline": [
      "M10 20H4V4h6v16Zm8-16v16h-6V4h6Zm-4 2v12h2V6h-2ZM6 18h2V6H6v12Z"
    ],
    "filled": [
      "M10 20H4V4h6v16Zm8-16v16h-6V4h6Z"
    ]
  },
  "pencil": {
    "outline": [
      "M4 16H6V18H8V20H10V22H2V14H4V16ZM12 20H10V18H12V20ZM14 18H12V16H14V18ZM10 16H8V14H10V16ZM16 16H14V14H16V16ZM6 14H4V12H6V14ZM12 14H10V12H12V14ZM18 14H16V12H18V14ZM8 12H6V10H8V12ZM14 12H12V10H14V12ZM20 12H18V10H20V12ZM10 10H8V8H10V10ZM18 10H16V8H18V10ZM22 10H20V8H22V10ZM12 8H10V6H12V8ZM16 8H14V6H16V8ZM20 8H18V6H20V8ZM14 6H12V4H14V6ZM18 6H16V4H18V6ZM16 4H14V2H16V4Z"
    ],
    "filled": []
  },
  "play": {
    "outline": [
      "M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"
    ],
    "filled": []
  },
  "plug": {
    "outline": [
      "M16 18h-3v4h-2v-4H8v-2h8v2Zm-8-2H6v-2h2v2Zm10 0h-2v-2h2v2Zm-8-9h4V2h2v5h5v2h-1v5h-2V9H6v5H4V9H3V7h5V2h2v5Z"
    ],
    "filled": [
      "M10 7h4V2h2v5h5v2h-1v5h-2v2h-2v2h-3v4h-2v-4H8v-2H6v-2H4V9H3V7h5V2h2v5Z"
    ]
  },
  "plus": {
    "outline": [
      "M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"
    ],
    "filled": []
  },
  "printer": {
    "outline": [
      "M6 4h2v4H6zm2-2h8v2H8zm8 2h2v4h-2z",
      "M4 6h16v2H4zM2 8h2v10H2zm2 10h2v2H4zm2-4h12v2H6z",
      "M6 14h2v8H6zm2 6h8v2H8zm8-6h2v8h-2zm2 4h2v2h-2zm2-10h2v10h-2zm-4 2h2v2h-2zm-4 0h2v2h-2z"
    ],
    "filled": []
  },
  "qr-code": {
    "outline": [
      "M7 22H4v-2h3v2Zm6 0h-2v-3h2v3Zm4 0h-2v-5h2v5Zm5 0h-2v-2h2v2ZM4 20H2v-3h2v3Zm5 0H7v-3h2v3Zm-2-3H4v-2h3v2Zm6 0h-2v-2h2v2Zm9 0h-5v-2h5v2ZM4 13H2v-2h2v2Zm7 0H6v-2h5v2Zm7 0h-3v-2h3v2Zm4 0h-2v-2h2v2Zm-9-2h-2V6h2v5ZM7 9H4V7h3v2Zm13 0h-3V7h3v2ZM4 7H2V4h2v3Zm5 0H7V4h2v3Zm8 0h-2V4h2v3Zm5 0h-2V4h2v3ZM7 4H4V2h3v2Zm6 0h-2V2h2v2Zm7 0h-3V2h3v2Z"
    ],
    "filled": [
      "M7 17h2v3H7v2H4v-2H2v-3h2v-2h3v2Zm6 5h-2v-3h2v3Zm4 0h-2v-5h2v5Zm5 0h-2v-2h2v2Zm-9-5h-2v-2h2v2Zm9 0h-5v-2h5v2ZM4 13H2v-2h2v2Zm7 0H6v-2h5v2Zm7 0h-3v-2h3v2Zm4 0h-2v-2h2v2Zm-9-2h-2V6h2v5ZM7 4h2v3H7v2H4V7H2V4h2V2h3v2Zm13 0h2v3h-2v2h-3V7h-2V4h2V2h3v2Zm-7 0h-2V2h2v2Z"
    ]
  },
  "receipt": {
    "outline": [
      "M3 2h2v18H3zm16 0h2v18h-2zM5 4h2v2H5zm4 0h2v2H9zM5 20h14v2H5zm8-16h2v2h-2zM7 2h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm2 2h2v2h-2zM7 8h10v2H7zm0 4h10v2H7zm0 4h4v2H7z"
    ],
    "filled": []
  },
  "redo": {
    "outline": [
      "M20 8H6v2h14zM4 10h2v8H4zm2 8h6v2H6z",
      "M18 6h-2v6h2zm-2-2h-2v8h2zm0 8h-2v2h2z"
    ],
    "filled": []
  },
  "refresh": {
    "outline": [
      "M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"
    ],
    "filled": [
      "M13 20H9V18H13V20ZM19 14H23V16H21V18H19V20H17V18H15V16H13V14H17V8H19V14ZM9 18H7V16H9V18ZM7 6H9V8H11V10H7V16H5V10H1V8H3V6H5V4H7V6ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"
    ]
  },
  "save": {
    "outline": [
      "M20 22H4V20H6V14H8V20H16V14H18V20H20V22ZM4 20H2V4H4V20ZM22 20H20V6H22V20ZM16 14H8V12H16V14ZM12 10H6V6H12V10ZM20 6H18V4H20V6ZM18 4H4V2H18V4Z"
    ],
    "filled": []
  },
  "search": {
    "outline": [
      "M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm14 0h-2V6h2v8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z"
    ],
    "filled": []
  },
  "server": {
    "outline": [
      "M6 7h4v2H6zm0 8h4v2H6zM2 5h2v14H2zm18 0h2v14h-2zM4 19h16v2H4zM4 3h16v2H4zm0 8h16v2H4z"
    ],
    "filled": []
  },
  "share": {
    "outline": [
      "M20 22H4V20H20V22ZM4 20H2V14H4V20ZM22 20H20V14H22V20ZM13 4H15V6H17V8H13V18H11V8H7V6H9V4H11V2H13V4ZM9 14H4V12H9V14ZM20 14H15V12H20V14Z"
    ],
    "filled": []
  },
  "shopping-cart": {
    "outline": [
      "M2 2h2v2H2zm2 6h2v4H4zm2 4h2v4H6zm2 4h10v2H8zm10-4h2v4h-2zm2-4h2v4h-2zM4 6h18v2H4zm0-4h2v4H4zm2 17h3v3H6zm11 0h3v3h-3z"
    ],
    "filled": []
  },
  "sliders": {
    "outline": [
      "M8 14H7v6H5v-6H2v-2h6v2Zm5 6h-2V10h2v10Zm9-2h-3v2h-2v-2h-1v-2h6v2Zm-3-4h-2V4h2v10ZM7 10H5V4h2v6Zm6-4h2v2H9V6h2V4h2v2Z"
    ],
    "filled": []
  },
  "smartphone": {
    "outline": [
      "M6 2h12v2H6zm0 18h12v2H6zM4 4h2v16H4zm14 0h2v16h-2zm-7 13h2v2h-2z"
    ],
    "filled": []
  },
  "smile": {
    "outline": [
      "M6 20h12v2H6zM6 2h12v2H6zm12 2h2v2h-2zM4 4h2v2H4zm0 14h2v2H4zm14 0h2v2h-2zM2 6h2v12H2zm18 0h2v12h-2zM7 13h2v2H7zm2 2h6v2H9zm6-2h2v2h-2zM8 8h2v2H8zm6 0h2v2h-2z"
    ],
    "filled": []
  },
  "snowflake": {
    "outline": [
      "M13 24h-2v-2h2v2Zm-2-2H9v-2H7v2H2v-5h2v3h3v-2h2v-2h2v6Zm4-4h2v2h-2v2h-2v-6h2v2Zm7 4h-5v-2h3v-3h2v5ZM4 15H2v-2h6v2H6v2H4v-2Zm18 0h-2v2h-2v-2h-2v-2h6v2ZM2 13H0v-2h2v2Zm22 0h-2v-2h2v2ZM6 9h2v2H2V9h2V7h2v2Zm14 0h2v2h-6V9h2V7h2v2Zm-9-1H9V6H7V4h2V2h2v6Zm4-4h2V2h5v5h-2V4h-3v2h-2v2h-2V2h2v2ZM7 4H4v3H2V2h5v2Zm6-2h-2V0h2v2Z"
    ],
    "filled": [
      "M13 24h-2v-2h2v2Zm-2-2H9v-2H7v2H2v-5h2v3h3v-2h2v-2h2v6Zm4-4h2v2h-2v2h-2v-6h2v2Zm7 4h-5v-2h3v-3h2v5ZM8 15H6v2H4v-2H2v-2h6v2Zm14 0h-2v2h-2v-2h-2v-2h6v2Zm-8-1h-4v-4h4v4ZM2 13H0v-2h2v2Zm22 0h-2v-2h2v2ZM6 9h2v2H2V9h2V7h2v2Zm14 0h2v2h-6V9h2V7h2v2Zm-9-1H9V6H7V4h2V2h2v6Zm4-4h2V2h5v5h-2V4h-3v2h-2v2h-2V2h2v2ZM7 4H4v3H2V2h5v2Zm6-2h-2V0h2v2Z"
    ]
  },
  "sofa": {
    "outline": [
      "M5 3h14v2H5zM3 5h2v3H3zM1 8h6v2H1zm0 2h2v7H1zm2 7h18v2H3zm18-7h2v7h-2zm-4-2h6v2h-6zm0 2h2v2h-2zM7 12h10v2H7zm-2-2h2v2H5zm6-5h2v7h-2zm8 0h2v3h-2zm0 14h2v2h-2zM3 19h2v2H3z"
    ],
    "filled": []
  },
  "sparkles": {
    "outline": [
      "M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z",
      "M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z"
    ],
    "filled": []
  },
  "spinner": {
    "outline": [
      "M13 22H11V15H13V22ZM5 21H3V19H5V21ZM21 19V21H19V19H21ZM7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 17H7V15H9V17ZM17 17H15V15H17V17ZM9 13H2V11H9V13ZM22 13H15V11H22V13ZM9 9H7V7H9V9ZM13 9H11V2H13V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7ZM5 5H3V3H5V5ZM21 5H19V3H21V5Z"
    ],
    "filled": []
  },
  "square-alert": {
    "outline": [
      "M4 2h16v2H4zm0 18h16v2H4zM20 4h2v16h-2zM2 4h2v16H2zm9 2h2v8h-2zm0 10h2v2h-2z"
    ],
    "filled": []
  },
  "star": {
    "outline": [
      "M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z"
    ],
    "filled": []
  },
  "stop": {
    "outline": [
      "M20 20H4V4H20V20ZM6 18H18V6H6V18ZM14 14H10V10H14V14Z"
    ],
    "filled": [
      "M20 20H4V4H20V20ZM10 14H14V10H10V14Z"
    ]
  },
  "sun": {
    "outline": [
      "M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z"
    ],
    "filled": [
      "M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2ZM15 9h2v6h-2v2H9v-2H7V9h2V7h6v2ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z"
    ]
  },
  "table": {
    "outline": [
      "M2 3h20v18H2V3zm2 4v5h7V7H4zm9 0v5h7V7h-7zm7 7h-7v5h7v-5zm-9 5v-5H4v5h7z"
    ],
    "filled": []
  },
  "tools": {
    "outline": [
      "M9 22H7v-2h2v2Zm12-6h2v6h-6v-6h2v-6h2v6Zm-2 2v2h2v-2h-2ZM7 20H5v-8h2v8Zm4 0H9v-8h2v8Zm-6-8H3v-2h2v2Zm8 0h-2v-2h2v2ZM3 10H1V4h2v6Zm12 0h-2V4h2v6Zm4 0h-2V4h2v6Zm4 0h-2V4h2v6ZM7 6h2V2h4v2h-2v4H5V4H3V2h4v4Zm14-2h-2V2h2v2Z"
    ],
    "filled": [
      "M7 6h2V2h2v2h2v6h-2v2H9v4h2v6H5v-6h2v-4H5v-2H3V4h2V2h2v4Zm12-2h2v6h-2v6h2v6h-6v-6h2v-6h-2V4h2V2h2v2Z"
    ]
  },
  "trash": {
    "outline": [
      "M18 22H6V20H18V22ZM9 6H15V4H17V6H22V8H20V20H18V8H6V20H4V8H2V6H7V4H9V6ZM15 4H9V2H15V4Z"
    ],
    "filled": []
  },
  "undo": {
    "outline": [
      "M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"
    ],
    "filled": []
  },
  "unlock": {
    "outline": [
      "M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v2h-2z"
    ],
    "filled": []
  },
  "upload": {
    "outline": [
      "M19 21H5v-2h14v2ZM5 19H3v-4h2v4Zm16 0h-2v-4h2v4ZM13 5h2v2h2v2h-4v8h-2V9H7V7h2V5h2V3h2v2Z"
    ],
    "filled": []
  },
  "usb": {
    "outline": [
      "M19 22H5V20H19V22ZM7 13H17V4H19V13H21V20H19V15H5V20H3V13H5V4H7V13ZM11 11H9V6H11V11ZM15 11H13V6H15V11ZM17 4H7V2H17V4Z"
    ],
    "filled": [
      "M21 20H19V22H5V20H3V15H21V20ZM17 4H19V13H5V4H7V2H17V4ZM9 11H11V6H9V11ZM13 11H15V6H13V11Z"
    ]
  },
  "user": {
    "outline": [
      "M9 2h6v2H9zm0 8h6v2H9zm6-6h2v6h-2zM7 4h2v6H7zM4 18h2v4H4zm14 0h2v4h-2zM8 14h8v2H8zm-2 2h2v2H6zm10 0h2v2h-2z"
    ],
    "filled": []
  },
  "user-plus": {
    "outline": [
      "M9 2h6v2H9zm0 8h6v2H9zm6-6h2v6h-2zM7 4h2v6H7zM4 18h2v4H4zm14 0h2v4h-2zM8 14h8v2H8zm-2 2h2v2H6z",
      "M18 16h2v6h-2z",
      "M16 18h6v2h-6z"
    ],
    "filled": []
  },
  "users": {
    "outline": [
      "M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"
    ],
    "filled": []
  },
  "video": {
    "outline": [
      "M20 17V7h2v10zm-2-2V9h2v6zM2 7h2v10H2zm14 0h2v10h-2zM4 5h12v2H4zm0 12h12v2H4z"
    ],
    "filled": []
  },
  "volume": {
    "outline": [
      "M17 22h-2v-2h-2v-2h2V6h-2V4h2V2h2v20Zm-4-4h-2v-2h2v2ZM11 8v2H9v4h2v2H7V8h4Zm2 0h-2V6h2v2Z"
    ],
    "filled": []
  },
  "volume-2": {
    "outline": [
      "M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"
    ],
    "filled": []
  },
  "volume-x": {
    "outline": [
      "M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"
    ],
    "filled": [
      "M13 22h-2v-2H9v-2H7v-2H3V8h4V6h2V4h2V2h2v20Zm4.001-6.776h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2Z"
    ]
  },
  "wand": {
    "outline": [
      "M14 22H12V20H14V22ZM20 22H18V20H20V22ZM5 19H9V21H3V15H5V19ZM18 20H16V18H18V20ZM22 20H20V18H22V20ZM11 19H9V16H11V19ZM20 18H18V16H20V18ZM13 16H11V13H13V16ZM8 15H5V13H8V15ZM11 13H8V11H11V13ZM15 13H13V11H15V13ZM21 13H19V11H21V13ZM4 12H2V10H4V12ZM13 11H11V9H13V11ZM17 11H15V9H17V11ZM15 9H13V7H15V9ZM19 9H17V7H19V9ZM6 8H4V6H6V8ZM17 7H15V5H17V7ZM21 7H19V5H17V3H21V7ZM4 6H2V4H4V6ZM8 6H6V4H8V6ZM13 5H11V3H13V5ZM6 4H4V2H6V4Z"
    ],
    "filled": [
      "M14 22H12V20H14V22ZM20 22H18V20H20V22ZM21 7H19V9H17V11H15V13H13V16H11V19H9V21H3V15H5V13H8V11H11V9H13V7H15V5H17V3H21V7ZM18 20H16V18H18V20ZM22 20H20V18H22V20ZM20 18H18V16H20V18ZM21 13H19V11H21V13ZM4 12H2V10H4V12ZM6 8H4V6H6V8ZM4 6H2V4H4V6ZM8 6H6V4H8V6ZM13 5H11V3H13V5ZM6 4H4V2H6V4Z"
    ]
  },
  "warning-diamond": {
    "outline": [
      "M2 10h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 8h2v2H4zm0 8h2v-2H4zm16-8h-2v2h2zm0 8h-2v-2h2zM6 6h2v2H6zm0 12h2v-2H6zM18 6h-2v2h2zm0 12h-2v-2h2zM8 4h2v2H8zm0 16h2v-2H8zm8-16h-2v2h2zm0 16h-2v-2h2zM10 2h2v2h-2zm0 20h2v-2h-2zm4-20h-2v2h2zm0 20h-2v-2h2zm-3-5h2v-2h-2zm0-4h2V7h-2z"
    ],
    "filled": []
  },
  "watch": {
    "outline": [
      "M15 23h-2v-4h-2v4H9v-6h6v6Zm-6-6H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 15H5V9h2v6Zm12 0h-2V9h2v6Zm-6-4h2v2h-4V9h2v2ZM9 9H7V7h2v2Zm8 0h-2V7h2v2Zm-6-4h2V1h2v6H9V1h2v4Z"
    ],
    "filled": [
      "M15 23h-2v-4h-2v4H9v-6H7v-2H5V9h2V7h2V1h2v4h2V1h2v6h2v2h2v6h-2v2h-2v6Zm-4-10h4v-2h-2V9h-2v4Z"
    ]
  },
  "wifi": {
    "outline": [
      "M11 19h2v2h-2zm-4-3h2v2H7zm8 0h2v2h-2zm-6-2h6v2H9zm-5-1h2v2H4zm2-2h2v2H6zm2-2h8v2H8zm-7 1h2v2H1zm20 0h2v2h-2zM3 8h2v2H3zm2-2h2v2H5zm2-2h10v2H7zm12 4h2v2h-2zm-2-2h2v2h-2zm1 7h2v2h-2zm-2-2h2v2h-2z"
    ],
    "filled": []
  },
  "zap": {
    "outline": [
      "M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2v2Zm12 6h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2v-2h2v2Zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2v8Zm-8 2H4V9h2v2Zm2-2H6V7h2v2Zm2-2H8V5h2v2Z"
    ],
    "filled": []
  },
  "zoom-in": {
    "outline": [
      "M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm7-5h3v2h-3v3H9v-3H6V9h3V6h2v3Zm7 5h-2V6h2v8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z"
    ],
    "filled": []
  },
  "zoom-out": {
    "outline": [
      "M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm14 0h-2V6h2v8Zm-4-5v2H6V9h8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z"
    ],
    "filled": []
  }
};
const UI_ICON_REGISTRY = {
  "album": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "archive": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "arrow-down": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "arrow-left": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "arrow-right": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "arrow-up": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "avatar-circle": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "battery": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "bell": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "book": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "book-open": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "bookmark": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "box": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "bulletlist": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "calendar": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "calendar-sharp": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "camera": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "chart-bar-big": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "check": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "check-double": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "chevron-down": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "chevron-left": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "chevron-right": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "chevron-up": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "circle-info": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "circle-question": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "clipboard": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "clock": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "close": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "cloud": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "compass": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "copy": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "credit-card": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "cross": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "download": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "drag-and-drop": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "eraser": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "external-link": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "eye": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "eye-off": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "file": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "filter": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "flag": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "folder": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "folder-plus": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "frame": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "gallery-thumbnails": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "gear": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "gift": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "grid": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "grid-2x2-2": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "heart": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "home": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "hourglass": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "image": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "images": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "infinity": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "info-box": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "key": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "keyboard": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "label": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "languages": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "laptop": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "layout": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "lightbulb": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "loader": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "lock": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "map": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "map-pin": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "menu": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "message-reply": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "mic": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "minus": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "monitor": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "moon": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "more-horizontal": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "mouse": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "mug": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "music": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "package": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "pause": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "pencil": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "play": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "plug": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "plus": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "printer": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "qr-code": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "receipt": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "redo": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "refresh": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "save": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "search": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "server": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "share": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "shopping-cart": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "sliders": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "smartphone": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "smile": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "snowflake": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "sofa": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "sparkles": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "spinner": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "square-alert": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "star": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "stop": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "sun": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "table": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "tools": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "trash": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "undo": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "unlock": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "upload": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "usb": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "user": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "user-plus": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "users": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "video": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "volume": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "volume-2": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "volume-x": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "wand": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "warning-diamond": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "watch": {
    "weights": [
      "outline",
      "filled"
    ],
    "filledFromSource": true
  },
  "wifi": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "zap": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "zoom-in": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  },
  "zoom-out": {
    "weights": [
      "outline"
    ],
    "filledFromSource": false
  }
};

/* 唯一的图标出口。weight 默认 outline；要 filled 但源里没有，回落 outline 而不是画一个出来。 */
function uiIcon(icon, weight){
  const entry = UI_ICON_PATHS[icon];
  if (!entry) return '';
  const ds = (weight === 'filled' && entry.filled && entry.filled.length) ? entry.filled : entry.outline;
  return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
    ds.map((d) => '<path fill="currentColor" d="' + d + '"/>').join('') + '</svg>';
}
function uiGlyph(icon, weight){
  const svg = uiIcon(icon, weight);
  return svg ? '<span class="glyph">' + svg + '</span>' : '';
}
function uiIconWeights(icon){
  const entry = UI_ICON_REGISTRY[icon];
  return entry ? entry.weights.slice() : [];
}
function uiIconNames(){ return Object.keys(UI_ICON_PATHS).sort(); }
/* 多选标记：pixelarticons 的 check（24 网格像素勾）。单选仍用 8×8 方块。 */
function uiCheck(){ return uiIcon('check'); }

if (typeof window !== 'undefined') {
  window.UI_ICONS = UI_ICON_PATHS;
  window.UI_ICON_REGISTRY = UI_ICON_REGISTRY;
  window.uiIcon = uiIcon; window.uiGlyph = uiGlyph; window.uiIconWeights = uiIconWeights;
  window.uiIconNames = uiIconNames; window.uiCheck = uiCheck;
  // 兼容旧调用点，名字仍走同一张表；不在表里的返回空，调用方不得兜底自绘。
  window.mhIcon = uiIcon; window.mhGlyph = uiGlyph; window.mhCheck = uiCheck;
}
