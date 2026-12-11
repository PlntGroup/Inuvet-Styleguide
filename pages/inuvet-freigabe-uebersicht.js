/* ═══════════════════════════════════════════════════════
   Historie · Auswertung (früher Seite „Übersicht“) — Mockup
   Beispieldaten. Im Theme rechnet Liquid aus
   customer.metafields.custom.prescriptions_used die Monatswerte
   und gibt sie als JSON an dieses Skript.
   ═══════════════════════════════════════════════════════ */

const UEBERSICHT_SAMPLE = {
  months: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  monthsLong: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  year: 2026,
  approved: [8, 10, 9, 12, 14, 11, 13, 15, 12, 16, 14, 8],
  redeemed: [5, 7, 6, 9, 10, 7, 9, 11, 8, 11, 9, 4]
};

/** Saubere Achsenschritte: 0 / 5 / 10 / 15 / 20 */
function uebersichtNiceMax(max) {
  const step = max <= 10 ? 2 : max <= 25 ? 5 : max <= 50 ? 10 : 25;
  return { top: Math.ceil(max / step) * step, step };
}

function uebersichtRenderChart(el, d) {
  const { top, step } = uebersichtNiceMax(Math.max(...d.approved));
  const pct = v => (v / top) * 100 + '%';

  const y = document.createElement('div');
  y.className = 'bar-chart__y';
  y.setAttribute('aria-hidden', 'true');
  const plot = document.createElement('div');
  plot.className = 'bar-chart__plot';
  plot.style.setProperty('--chart-cols', d.months.length);
  const grid = document.createElement('div');
  grid.className = 'bar-chart__grid';
  for (let v = 0; v <= top; v += step) {
    const t = document.createElement('span');
    t.textContent = v;
    t.style.bottom = pct(v);
    y.appendChild(t);
    if (v > 0) {
      const g = document.createElement('span');
      g.style.bottom = pct(v);
      grid.appendChild(g);
    }
  }
  plot.appendChild(grid);

  const tip = document.createElement('div');
  tip.className = 'bar-chart__tip';
  tip.hidden = true;

  d.months.forEach((m, i) => {
    const total = d.approved[i];
    const red = d.redeemed[i];
    const open = total - red;
    const label = `${d.monthsLong[i]} ${d.year}: ${total} Freigaben, davon ${red} eingelöst`;
    const col = document.createElement('button');
    col.type = 'button';
    col.className = 'bar-chart__col';
    col.setAttribute('aria-label', label);
    // oben: noch nicht eingelöst (hell), unten: eingelöst (dunkel) — zusammen = Freigaben gesamt
    col.innerHTML =
      (open ? `<span class="bar-chart__seg" style="--seg: var(--chart-2); height: calc(${pct(open)} - var(--chart-gap))"></span>` : '') +
      (red ? `<span class="bar-chart__seg" style="--seg: var(--chart-1); height: ${pct(red)}"></span>` : '');
    const show = () => {
      tip.innerHTML = `<strong>${d.monthsLong[i]} ${d.year}</strong>${total} Freigaben<br>` +
        `<i style="--swatch: var(--chart-1)"></i>${red} eingelöst<br>` +
        `<i style="--swatch: var(--chart-2)"></i>${open} noch nicht eingelöst`;
      tip.hidden = false;
      const c = col.getBoundingClientRect();
      const host = el.getBoundingClientRect();
      const barTop = col.lastElementChild ? col.firstElementChild.getBoundingClientRect().top : c.bottom;
      tip.style.left = Math.min(Math.max(c.left + c.width / 2 - host.left, tip.offsetWidth / 2), host.width - tip.offsetWidth / 2) + 'px';
      tip.style.top = (barTop - host.top) + 'px';
    };
    const hide = () => { tip.hidden = true; };
    col.addEventListener('mouseenter', show);
    col.addEventListener('focus', show);
    col.addEventListener('mouseleave', hide);
    col.addEventListener('blur', hide);
    plot.appendChild(col);
  });

  const x = document.createElement('div');
  x.className = 'bar-chart__x';
  x.setAttribute('aria-hidden', 'true');
  x.style.setProperty('--chart-cols', d.months.length);
  x.innerHTML = d.months.map(m => `<span>${m}</span>`).join('');

  el.replaceChildren(y, plot, x, tip);
}

function uebersichtRenderTable(tbody, d) {
  tbody.innerHTML = d.months.map((m, i) =>
    `<tr><th scope="row">${d.monthsLong[i]} ${d.year}</th><td>${d.approved[i]}</td><td>${d.redeemed[i]}</td></tr>`
  ).join('');
}

function uebersichtSetState(state) {
  document.querySelectorAll('[data-state]').forEach(el => { el.hidden = el.dataset.state !== state; });
  // Historie: neue Praxis = nur der leere Zustand (Auswertung, Filter und Tabelle aus)
  const empty = state === 'empty';
  document.querySelectorAll('[data-overview], #processedFilters, #processedTableWrap').forEach(el => { el.hidden = empty; });
  const emptyBox = document.getElementById('processedEmpty');
  if (emptyBox && empty) emptyBox.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
  const d = UEBERSICHT_SAMPLE;
  const chart = document.getElementById('trendChart');
  if (chart) uebersichtRenderChart(chart, d);
  const tbody = document.querySelector('#trendTable tbody');
  if (tbody) uebersichtRenderTable(tbody, d);

  // Praxis-Zustand gilt seitenübergreifend (blendet auch Übersicht/Historie im Menü aus)
  const ctx = document.getElementById('ctxState');
  const state = empfehlungGetPracticeState();
  uebersichtSetState(state);
  if (ctx) {
    ctx.value = state;
    ctx.addEventListener('change', () => {
      uebersichtSetState(ctx.value);
      empfehlungSetPracticeState(ctx.value);
    });
  }
});
