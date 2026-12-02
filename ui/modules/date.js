// Dátum: balra az év, a hónap és a nap (a Dátum és idő beállítás formátumában; a hónap és a nap
// élénkebb, mint az év), jobbra a hét sorszáma (ISO 8601). Kattintásra a panel mellett kinyílik a
// naptár (parts/flyout.js).
(() => {
  const { defineModule, $, T, dateLines } = window.HUB;

  // a hét sorszáma (ISO 8601: a hét hétfőn kezdődik, az év első hete a januári csütörtököt tartalmazza)
  const isoWeek = (d) => {
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil(((t - yearStart) / 86400000 + 1) / 7);
  };

  defineModule({
    id: 'date',
    title: 'secDate',
    name: 'sDate',
    defaultOn: false,
    className: 'date',
    tip: 'calOpen',
    html: () => `
      <div class="date-rows">
        <div class="date-line"><span id="dTop">----</span><b class="wk-n" id="week">--</b></div>
        <div class="date-line"><span id="dBottom">--</span><span class="wk-l">${T('calWeekShort')}</span></div>
      </div>`,
    setup(ctx) {
      ctx.el.addEventListener('click', () => {
        if (ctx.demo) return ctx.toast('Demo: calendar');
        ctx.post({ type: 'calendar-open', ...ctx.rect(ctx.el) });
      });
      return {
        tick(d) {
          const [top, bottom] = dateLines(d);
          // melyik sor az év (a formátumtól függően fent vagy lent): az halványabb
          const yearTop = top.startsWith(String(d.getFullYear()));
          $('dTop').textContent = top;
          $('dTop').className = yearTop ? 'dy' : 'dmd';
          $('dBottom').textContent = bottom;
          $('dBottom').className = yearTop ? 'dmd' : 'dy';
          $('week').textContent = isoWeek(d);
        },
        // a dátum kiemelve, amíg a naptár nyitva van
        message(msg) {
          if (msg.type === 'fly-state') ctx.el.classList.toggle('open', !!msg.open && msg.kind === 'calendar');
        },
      };
    },
    strings: {
      hu: { secDate: '// DÁTUM', sDate: 'Dátum', calOpen: 'Naptár' },
      en: { secDate: '// DATE', sDate: 'Date', calOpen: 'Calendar' },
      pl: { secDate: '// DATA', sDate: 'Data', calOpen: 'Kalendarz' },
      de: { secDate: '// DATUM', sDate: 'Datum', calOpen: 'Kalender' },
      es: { secDate: '// FECHA', sDate: 'Fecha', calOpen: 'Calendario' },
    },
  });
})();
