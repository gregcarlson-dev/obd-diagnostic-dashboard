/* Ask a Mechanic: works offline from the built-in code library; online it adds a free AI mechanic
   (Cloudflare AI via thetexasmap.com, 25 questions a day) that sees your car, codes and live readings. */
(function(){
  var API = 'https://thetexasmap.com/api/ask';
  var css = document.createElement('style');
  css.textContent = ''
    + '.ask-fab{position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:900;display:flex;align-items:center;gap:8px;padding:12px 16px;border-radius:999px;border:0;background:#ffc531;color:#111;font-weight:800;font-size:15px;box-shadow:0 10px 24px rgba(0,0,0,.35);cursor:pointer}'
    + '.ask-panel{position:fixed;right:12px;left:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:910;max-width:440px;margin-left:auto;max-height:72vh;display:none;flex-direction:column;background:var(--card,#141a24);color:var(--text,#eef2f7);border:1px solid rgba(255,197,49,.45);border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.45);overflow:hidden}'
    + '.ask-panel.open{display:flex}'
    + '.ask-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(127,127,127,.25);font-weight:800}'
    + '.ask-mode{font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(127,127,127,.18)}.ask-mode.on{background:rgba(52,199,89,.2);color:#34c759}'
    + '.ask-head button{background:none;border:0;color:inherit;font-size:20px;cursor:pointer;line-height:1}'
    + '.ask-body{padding:12px 14px;overflow:auto;font-size:14.5px;line-height:1.5}'
    + '.ask-ex{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ask-ex button{border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit;border-radius:999px;padding:6px 10px;font-size:13px;cursor:pointer}'
    + '.ask-q{margin-top:12px;font-weight:700;opacity:.85}.ask-a{margin:8px 0;white-space:pre-wrap}.ask-a b{color:#ffc531}'
    + '.ask-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(127,127,127,.25)}'
    + '.ask-form input{flex:1;min-width:0;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit}'
    + '.ask-form button{border:0;border-radius:12px;padding:0 14px;background:#ffc531;color:#111;font-weight:800;cursor:pointer}'
    + '.ask-foot{padding:0 14px 10px;font-size:11.5px;opacity:.65}'
    + '@media(min-width:1024px){.ask-fab{bottom:24px;right:24px}.ask-panel{bottom:84px;right:24px;left:auto;width:420px}}';
  document.head.appendChild(css);

  var fab = document.createElement('button'); fab.type = 'button'; fab.className = 'ask-fab'; fab.textContent = '\u2728 Ask a mechanic';
  var pan = document.createElement('div'); pan.className = 'ask-panel'; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Ask a mechanic');
  pan.innerHTML = '<div class="ask-head"><span>\u2728 Ask a mechanic</span><span class="ask-mode"></span><button type="button" aria-label="Close">\u00d7</button></div>'
    + '<div class="ask-body"><div>Ask about a code, a noise, or what to fix first. It knows your car and your scan results.</div>'
    + '<div class="ask-ex"><button>What do my codes mean?</button><button>Is it safe to drive?</button><button>What should I check first?</button><button>What would a shop charge?</button></div></div>'
    + '<form class="ask-form"><input maxlength="300" placeholder="e.g. What does P0171 mean?" aria-label="Your question"><button type="submit">Ask</button></form>'
    + '<div class="ask-foot"></div>';
  document.body.appendChild(fab); document.body.appendChild(pan);
  var body = pan.querySelector('.ask-body'), form = pan.querySelector('form'), input = form.querySelector('input'), mode = pan.querySelector('.ask-mode'), foot = pan.querySelector('.ask-foot');
  function setMode(){
    var on = navigator.onLine;
    mode.textContent = on ? 'Online \u00b7 AI' : 'Offline \u00b7 built-in';
    mode.classList.toggle('on', on);
    foot.textContent = on ? 'Free AI mechanic \u00b7 25 questions a day \u00b7 not a substitute for an inspection.' : 'Offline: answers come from the built-in code library on this device.';
  }
  setMode(); window.addEventListener('online', setMode); window.addEventListener('offline', setMode);
  fab.addEventListener('click', function(){ pan.classList.add('open'); fab.style.display = 'none'; setTimeout(function(){ input.focus(); }, 50); });
  pan.querySelector('.ask-head button').addEventListener('click', function(){ pan.classList.remove('open'); fab.style.display = ''; });
  [].forEach.call(pan.querySelectorAll('.ask-ex button'), function(b){ b.type = 'button'; b.addEventListener('click', function(){ input.value = b.textContent; ask(); }); });
  form.addEventListener('submit', function(e){ e.preventDefault(); ask(); });

  var O = window.OBD || {};
  function S(){ return O.state || { dtcs:[], data:{} }; }
  function veh(){ try { return (O.vehicleText ? O.vehicleText() : '') || ''; } catch(e){ return ''; } }
  function codesFor(q){
    var list = (S().dtcs || []).map(function(c){ return typeof c === 'string' ? c : (c.code || c.c || ''); }).filter(Boolean);
    (q.toUpperCase().match(/\b[PCBU][0-9][0-9A-F]{3}\b/g) || []).forEach(function(c){ if (list.indexOf(c) < 0) list.push(c); });
    return list;
  }
  function liveText(){
    var d = S().data || {}, out = [];
    var L = { rpm:'RPM', speedKmh:'speed km/h', coolantC:'coolant \u00b0C', intakeC:'intake \u00b0C', throttle:'throttle %', load:'load %', stft:'short-term fuel trim %', ltft:'long-term fuel trim %', o2:'O2 V' };
    for (var k in L) if (d[k] != null) out.push(L[k] + ' ' + d[k]);
    return out.join(', ');
  }
  function esc(s){ return String(s).replace(/[&<>]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; }); }
  /* offline answer from the built-in library */
  function local(q, codes){
    if (!codes.length) return 'No trouble codes on this scan yet. Connect your adapter and tap Scan, or type a code like P0420.\n\nOffline tip: a steady check-engine light means get it checked soon; a flashing one means a misfire that can damage the catalytic converter, so ease off and get it looked at right away.';
    return codes.map(function(c){
      var i = O.dtcInfo ? O.dtcInfo(c) : { t:'', d:'' };
      var s = '<b>' + c + ' \u2014 ' + esc(i.t) + '</b>\n' + esc(i.d);
      var parts = (O.CODE_PARTS && O.CODE_PARTS[c]) || [];
      if (parts.length && O.PARTS){ var PARTS = O.PARTS;
        s += '\nCheck first: ' + parts.map(function(p){ var x = PARTS[p]; return x ? esc(x.n) + ' (' + esc(x.d) + ', ' + esc(x.c) + ')' : ''; }).filter(Boolean).join('; ');
      }
      var est = (O.ESTIMATES && O.ESTIMATES[c]);
      if (est) s += '\nTypical shop price: $' + est.low + '\u2013$' + est.high + ' (' + esc(est.fix) + ')';
      return s;
    }).join('\n\n');
  }
  var busy = false;
  function ask(){
    var q = input.value.trim(); if (q.length < 3 || busy) return;
    busy = true; input.value = '';
    var codes = codesFor(q);
    var qd = document.createElement('div'); qd.className = 'ask-q'; qd.textContent = q; body.appendChild(qd);
    var ad = document.createElement('div'); ad.className = 'ask-a'; body.appendChild(ad);
    function offline(note){ ad.innerHTML = local(q, codes) + (note ? '\n\n<i>' + note + '</i>' : ''); }
    if (!navigator.onLine){ offline(''); busy = false; body.scrollTop = body.scrollHeight; return; }
    ad.textContent = 'Thinking\u2026';
    var ctx = 'Vehicle: ' + (veh() || 'unknown') + '\nCodes: ' + (codes.length ? codes.map(function(c){ var i = O.dtcInfo ? O.dtcInfo(c) : {}; return c + ' (' + (i.t || '') + ')'; }).join('; ') : 'none read') + '\nLive readings: ' + (liveText() || 'not connected');
    fetch(API, { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ mode:'car', q:q, ctx:ctx }) })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j.answer){ ad.innerHTML = esc(j.answer).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); if (typeof j.left === 'number') foot.textContent = 'Free AI mechanic \u00b7 ' + j.left + ' questions left today \u00b7 not a substitute for an inspection.'; }
        else offline(j.msg ? j.msg + ' Here\u2019s what the built-in library says:' : '');
      })
      .catch(function(){ offline('Couldn\u2019t reach the AI, so here\u2019s the built-in library answer.'); })
      .then(function(){ busy = false; body.scrollTop = body.scrollHeight; });
  }
  /* make the whole dashboard load with no signal after the first visit */
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function(){});
})();
