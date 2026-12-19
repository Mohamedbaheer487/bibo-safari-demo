(() => {
const AR = S.AR, X = (e, a) => AR ? a : e, L = S.L;
const mk = h => { const s = document.createElement('section'); s.id = 'fx'; s.innerHTML = `<div class="wrap">${h}</div>`; document.getElementById('book').before(s); return s; };
const chips = (el, opts, cur) => el.innerHTML = opts.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}">${o[1]}</button>`).join('');
const LAT = 25.536, LON = 34.637, TZ = 'Africa/Cairo';
function sun(date, set) { const r = Math.PI / 180, n = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12) - Date.UTC(2000, 0, 1, 12)) / 864e5), Js = n - LON / 360, M = (357.5291 + .98560028 * Js) % 360, C = 1.9148 * Math.sin(M * r) + .02 * Math.sin(2 * M * r) + .0003 * Math.sin(3 * M * r), lam = (M + C + 282.9372) % 360, Jt = 2451545 + Js + .0053 * Math.sin(M * r) - .0069 * Math.sin(2 * lam * r), dec = Math.asin(Math.sin(lam * r) * Math.sin(23.44 * r)), w = Math.acos((Math.sin(-.833 * r) - Math.sin(LAT * r) * Math.sin(dec)) / (Math.cos(LAT * r) * Math.cos(dec))); return new Date((Jt + (set ? 1 : -1) * w / (2 * Math.PI) - 2440587.5) * 864e5); }
const fmt = d => d.toLocaleTimeString(AR ? 'ar-EG' : 'en-GB', { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true });
const s = mk(`<div class="fxw"><div><span class="kick">${X('Sunset countdown', 'العد التنازلي للغروب')}</span><h2>${X('Sunset in Port Ghalib: <em id="bbs"></em>', 'غروب بورت غالب: <em id="bbs"></em>')}</h2><p class="sub">${X('Calculated live for Port Ghalib. Our afternoon ride starts at 3:30 PM, so you reach the mountains for the golden light.', 'محسوب لحظيًا لبورت غالب. رحلة العصر بتبدأ 3:30، فتوصل الجبال وقت النور الدهبي.')}</p>
<div class="count" id="bbc"></div><button class="btn bp" id="bbgo">${X('Book the sunset ride', 'احجز رحلة الغروب')}</button></div>
<div><div class="sky" id="bbsky"><i></i></div><div class="legend"><span id="bbr"></span><span id="bbt"></span></div><div class="week" id="bbw"></div></div></div>`);
function tick() {
  const now = new Date(); let set = sun(now, 1); const rise = sun(now, 0); let tmr = false;
  if (now > set) { set = sun(new Date(now.getTime() + 864e5), 1); tmr = true; }
  bbs.textContent = fmt(set) + (tmr ? X(' tomorrow', ' بكرة') : '');
  const ms = set - now, h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), sc = Math.floor(ms % 6e4 / 1e3);
  bbc.innerHTML = [[h, X('hours', 'ساعة')], [m, X('min', 'دقيقة')], [sc, X('sec', 'ثانية')]].map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><small>${l}</small></div>`).join('');
  const p = Math.min(1, Math.max(0, (now - rise) / (sun(now, 1) - rise)));
  bbsky.querySelector('i').style[AR ? 'right' : 'left'] = (p * 100) + '%';
  bbr.textContent = X('Sunrise ', 'الشروق ') + fmt(rise); bbt.textContent = X('Sunset ', 'الغروب ') + fmt(sun(now, 1));
}
bbw.innerHTML = [...Array(7)].map((_, k) => { const d = new Date(Date.now() + k * 864e5); return `<div><b>${k === 0 ? X('Today', 'النهارده') : d.toLocaleDateString(AR ? 'ar-EG' : 'en-GB', { weekday: 'short' })}</b>${fmt(sun(d, 1))}</div>`; }).join('');
bbgo.onclick = () => { window.BOOK.st.time = '15:30'; window.BOOK.pick(['sunset']); };
tick(); setInterval(tick, 1000);
})();
