// Idő: óra és perc nagyban, alatta a perc másodperceit 12 szakaszban mutató sáv. 12 órás órával
// (Dátum és idő beállítás) a perc mellett kicsiben a napszak (de./du., AM/PM). Kattintásra a
// Windows „Dátum és idő” beállításai nyílnak meg.
(() => {
  const { defineModule, $, pad, dt, hour, ampm } = window.HUB;

  defineModule({
    id: 'clock',
    title: 'secClock',
    name: 'sClock',
    // kompakt nézet: a másodperc-sáv nélkül
    compact: 'clock',
    className: 'clock',
    tip: 'clockTip',
    html: () => `
      <div class="clock-row"><span id="hh">--</span><span class="colon">:</span><span id="mm">--</span><span class="ampm" id="ampm" hidden></span></div>
      <div class="sec-line"><div class="segs" id="segs">${'<i></i>'.repeat(12)}</div><span class="ss" id="ss">--</span></div>`,
    setup(ctx) {
      const segs = [...$('segs').children];
      ctx.el.addEventListener('click', () => {
        if (ctx.demo) return ctx.toast('Demo: date & time settings');
        ctx.post({ type: 'cmd', name: 'clock' });
      });
      return {
        tick(d) {
          const s = d.getSeconds();
          $('hh').textContent = hour(d);
          $('mm').textContent = pad(d.getMinutes());
          $('ampm').hidden = !dt.h12;
          if (dt.h12) $('ampm').textContent = ampm(d);
          $('ss').textContent = pad(s);
          // 5 másodpercenként egy szakasz; az éppen futó kiemelve
          const cur = Math.floor(s / 5);
          segs.forEach((el, i) => { el.classList.toggle('on', i < cur); el.classList.toggle('now', i === cur); });
        },
      };
    },
    strings: {
      hu: { secClock: '// IDŐ', sClock: 'Idő', clockTip: 'Kattints a Windows dátum- és időbeállításaihoz' },
      en: { secClock: '// TIME', sClock: 'Time', clockTip: 'Click for the Windows date and time settings' },
      pl: { secClock: '// CZAS', sClock: 'Czas', clockTip: 'Kliknij, aby otworzyć ustawienia daty i godziny Windows' },
      de: { secClock: '// ZEIT', sClock: 'Zeit', clockTip: 'Klicken für die Windows-Einstellungen für Datum und Uhrzeit' },
      es: { secClock: '// HORA', sClock: 'Hora', clockTip: 'Haz clic para abrir la configuración de fecha y hora de Windows' },
    },
  });
})();
