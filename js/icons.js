/* ============================================================
   内联 SVG 图标库 - 线性图标，清晰可控
   ============================================================ */
window.ICONS = {
  // 系统服务图标
  platform:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
  checkin:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  session:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3M6 9h4M6 13h8"/>',
  poster:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  live:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
  member:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/><path d="M17 5a3 3 0 0 1 0 6M19 13a4 4 0 0 1 3 4v3"/>',
  expo:'<path d="M3 9l9-6 9 6v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
  payment:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  video:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-4v12l-6-4z"/>',
  seating:'<path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6"/><path d="M3 18h18M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/>',
  hotel:'<path d="M3 21V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14M2 21h20"/><path d="M7 9h3v3H7zM14 9h3v3h-3zM7 16h3v5H7z"/>',
  bank:'<path d="M3 10l9-6 9 6M5 10v10M19 10v10M9 10v10M15 10v10M3 21h18"/>',
  // 会务服务图标
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  venue:'<path d="M3 21h18M5 21V8l7-4 7 4v13"/><path d="M9 21v-6h6v6M9 11h.01M15 11h.01"/>',
  megaphone:'<path d="M3 11v2a2 2 0 0 0 2 2h2l9 5V4L7 9H5a2 2 0 0 0-2 2z"/><path d="M19 9a3 3 0 0 1 0 6"/>',
  exhibition:'<path d="M4 21V9l8-5 8 5v12M2 21h20"/><path d="M9 21v-7h6v7"/>',
  support:'<path d="M12 3a9 9 0 0 0-9 9v6a3 3 0 0 0 3 3h2v-8H5"/><path d="M12 3a9 9 0 0 1 9 9v6a3 3 0 0 1-3 3h-2v-8h3"/>',
  design:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6M11 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
  hospitality:'<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 11h6M9 15h6M12 7v14"/>',
  // 通用图标
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  close:'<path d="M18 6L6 18M6 6l12 12"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 11a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/>',
  pin:'<path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  check:'<path d="M20 6L9 17l-5-5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  spark:'<path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/>'
};

window.icon = function(name, size){
  size = size || 24;
  const path = window.ICONS[name] || window.ICONS.spark;
  return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
};
