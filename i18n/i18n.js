/* i18n.js — 运行时：读取 messages.js 数据表，按语言回填可见文案。
   数据表是唯一收录处；本文件不写词条。
   window.I18N.lookup(enText) 按英文原文取条目；window.I18N.t(id, lang) 按稳定 id 取译文。
*/
(function () {
  'use strict';
  const TABLE = (typeof I18N_TABLE !== 'undefined') ? I18N_TABLE : {};
  const byEn = new Map();
  for (const [id, entry] of Object.entries(TABLE)) byEn.set(entry.en, entry);

  function lookup(enText) {
    return byEn.get(String(enText).trim());
  }
  function t(id, lang) {
    const entry = TABLE[id];
    if (!entry) return id;
    return entry[lang] ?? entry.en;
  }

  window.I18N = { TABLE, lookup, t };
})();
