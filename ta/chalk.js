// Shared by the TA board and the level page: chalk icons, the rough-chalk filter, helpers.
const ICONS = {
  hose: '<ellipse cx="28" cy="34" rx="20" ry="15"/><ellipse cx="28" cy="34" rx="13" ry="9.5"/><ellipse cx="28" cy="34" rx="6.5" ry="4.5"/><path d="M47 30h6v8h-6"/><path d="M53 34h6"/>',
  tray: '<path d="M6 24l26-10 26 10-26 10z"/><path d="M6 24v12l26 12 26-12V24"/><path d="M32 34v14"/><path d="M14 27l18 7 18-7"/>',
  rack: '<path d="M8 8v48"/><path d="M8 18h40l-6 7H8"/><path d="M8 36h40l-6 7H8"/><path d="M20 25v11M36 25v11"/><circle cx="52" cy="14" r="2"/><circle cx="52" cy="32" r="2"/>',
  cart: '<rect x="8" y="18" width="42" height="24" rx="1"/><path d="M8 30h42"/><path d="M50 22h9"/><circle cx="17" cy="50" r="5"/><circle cx="41" cy="50" r="5"/>',
  cnc: '<rect x="6" y="42" width="52" height="10" rx="1"/><path d="M12 42V16h40v26"/><path d="M12 21h40"/><rect x="27" y="21" width="10" height="13"/><path d="M32 34v5"/><path d="M18 52v5M46 52v5"/>',
  torch: '<path d="M6 56l20-20"/><path d="M4 50l10 10"/><path d="M26 36l8-8 6 6-8 8z"/><path d="M40 28l6-6"/><path d="M50 16l4-4M53 24l7-1M43 13l1-7"/><path d="M14 58h44" stroke-dasharray="3 5"/>',
  oven: '<rect x="8" y="8" width="48" height="42" rx="2"/><rect x="14" y="15" width="36" height="22" rx="1"/><path d="M18 22h28M18 30h28"/><path d="M14 44h8M42 44h8"/><path d="M14 50v6M50 50v6"/>',
  grinder: '<rect x="6" y="24" width="32" height="13" rx="6"/><path d="M38 27h7v8h-7"/><circle cx="50" cy="42" r="11"/><circle cx="50" cy="42" r="2"/><path d="M20 24v-6h8v6"/>',
  tig: '<path d="M6 46l24-14"/><path d="M30 32l9-5 4 6-9 5z"/><path d="M43 33l5 7"/><path d="M58 10L36 54"/><path d="M44 48c3 1 6 1 9-1"/><path d="M47 52l1 4M52 50l3 3"/>',
  job: '<rect x="14" y="8" width="36" height="48" rx="2"/><path d="M22 20h20M22 28h20M22 36h14"/>'
};
const X_SVG = '<svg class="x" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 10 Q50 52 89 91"/><path d="M90 12 Q48 50 10 88"/></svg>';
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const icon = name => `<svg viewBox="0 0 64 64" class="ico" aria-hidden="true">${ICONS[name] || ICONS.job}</svg>`;
const picture = j => `<div class="pic">${j.img
  ? `<div class="polaroid${j.land ? " land" : ""}"><img src="${esc(j.img)}" alt="${esc(j.title)}" loading="lazy"></div>`
  : icon(j.icon)}</div>`;
document.body.insertAdjacentHTML("afterbegin",
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></svg>');
const loadJobs = () => fetch("jobs.json", { cache: "no-cache" }).then(r => r.json());
