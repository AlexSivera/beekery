/* Beekery v3 — comportamiento.
   El contenido vive en el HTML; los horarios y la agenda en lib/manifest.js. */
(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  /* ---------- Hora local de Dénia ---------- */
  function madridNow() {
    var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return (parts.filter(function (p) { return p.type === t; })[0] || {}).value; };
      return { date: get("year") + "-" + get("month") + "-" + get("day"), day: map[get("weekday")], hour: (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60 };
    } catch (_) {
      var d = new Date();
      return { date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
    }
  }
  function fmt(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return hh + ":" + (mm < 10 ? "0" : "") + mm; }
  // Horario de una fecha concreta: primero los días especiales, luego la semana normal
  function special(date) { return data.especiales && date in data.especiales; }
  function hoursOn(date, week) {
    return special(date) ? data.especiales[date] : (week || data.hours || {})[new Date(date + "T12:00:00Z").getUTCDay()];
  }
  function dateIn(offset) {
    var d = new Date(NOW.date + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + offset);
    return d.toISOString().slice(0, 10);
  }
  // Próximo día abierto. bake = solo días en los que además hay pan en la agenda
  function nextOpen(week, bake) {
    for (var i = 1; i <= 45; i++) {
      var h = hoursOn(dateIn(i), week), d = (NOW.day + i) % 7;
      if (h && (!bake || (data.agenda && data.agenda[d]))) return { day: d, offset: i, hours: h };
    }
    return null;
  }
  function openLabel(n) {
    var day = n.offset === 1 ? "mañana" : "el " + data.dayNames[n.day];
    // A más de una semana vista, el día solo no basta: «el martes 19 de enero»
    if (n.offset > 6) day += " " + new Date(dateIn(n.offset) + "T12:00:00Z").toLocaleDateString("es-ES", { day: "numeric", month: "long", timeZone: "UTC" });
    return day + " a las " + fmt(n.hours[0]);
  }

  var NOW = madridNow();
  var TODAY = hoursOn(NOW.date);
  var CLOSED_FOR_TODAY = !TODAY || NOW.hour >= TODAY[1];
  // Día de horno que mostramos por defecto: hoy si aún abre hoy, si no el siguiente
  var FOCUS = (function () {
    if (!CLOSED_FOR_TODAY && data.agenda && data.agenda[NOW.day]) return { day: NOW.day, offset: 0 };
    return nextOpen(null, true) || { day: NOW.day, offset: 0 };
  })();

  function whenLabel(day) {
    // Si esta semana ese día está cerrado por fiestas, hablamos del día en general
    if (data.hours[day] && !hoursOn(dateIn((day - NOW.day + 7) % 7))) return "Los " + data.dayNames[day] + (day % 6 ? "" : "s");
    if (day === NOW.day) return "Hoy";
    if (day === (NOW.day + 1) % 7) return "Mañana";
    return "El " + data.dayNames[day];
  }

  /* ---------- Estado abierto / cerrado ---------- */
  function initStatus() {
    var el = $("[data-status]"), txt = $("[data-status-text]");
    if (!el || !txt || !data.hours) return;
    var today = TODAY, msg;
    if (today && NOW.hour >= today[0] && NOW.hour < today[1]) {
      el.classList.add("is-open");
      msg = "Abierto · hasta las " + fmt(today[1]);
    } else {
      el.classList.add("is-closed");
      if (today && NOW.hour < today[0]) msg = "Abrimos hoy a las " + fmt(today[0]);
      else {
        var n = nextOpen();
        if (n) msg = "Cerrado · abrimos " + openLabel(n);
      }
    }
    if (msg) txt.textContent = msg;
  }

  /* ---------- Dos obradores: estado y fila de hoy en cada uno ---------- */
  function initSedes() {
    var aviso = $("[data-aviso]");
    if (aviso && data.aviso && NOW.date <= data.aviso.hasta) { aviso.textContent = data.aviso.texto; aviso.hidden = false; }
    if (!data.sedes) return;
    $$("[data-sede]").forEach(function (card) {
      var hours = data.sedes[card.getAttribute("data-sede")];
      var st = $("[data-sede-status]", card);
      if (!hours || !st) return;
      var today = hoursOn(NOW.date, hours), open = !!(today && NOW.hour >= today[0] && NOW.hour < today[1]), msg;
      if (open) msg = "Abierto ahora · hasta las " + fmt(today[1]);
      else if (today && NOW.hour < today[0]) msg = "Cerrado · abre hoy a las " + fmt(today[0]);
      else {
        var n = nextOpen(hours);
        if (n) msg = "Cerrado · abre " + openLabel(n);
      }
      card.classList.toggle("is-open", open);
      st.classList.add(open ? "is-open" : "is-closed");
      if (msg) $("span", st).textContent = msg;
      if (!special(NOW.date)) $$("[data-days]", card).forEach(function (row) {
        if ((" " + row.getAttribute("data-days") + " ").indexOf(" " + NOW.day + " ") > -1) row.classList.add("is-today");
      });
    });
  }

  /* ---------- Hoy en el horno ---------- */
  function initHoy() {
    if (!data.agenda) return;
    var stage = $(".hoy-stage"), when = $("[data-hoy-when]"), dayEl = $("[data-hoy-day]"), list = $("[data-hoy-list]");
    var wa = $("[data-hoy-wa]"), tabs = $$("[data-hoy-week] [role=tab]");
    if (!stage || !dayEl || !list || !tabs.length) return;

    function render(day, animate) {
      var breads = data.agenda[day];
      var apply = function () {
        when.textContent = breads ? (whenLabel(day) + " sale del horno") : whenLabel(day);
        dayEl.textContent = cap(data.dayNames[day]);
        list.innerHTML = "";
        list.classList.toggle("is-rest", !breads);
        (breads || [hoursOn(dateIn((day - NOW.day + 7) % 7))
          ? "Este lunes abrimos por fiestas. Pregúntanos qué pan sale."
          : "Los lunes el horno descansa. Nos vemos el martes a las 8:00."]).forEach(function (b) {
          var li = document.createElement("li"); li.textContent = b; list.appendChild(li);
        });
        if (wa) {
          var txt = breads
            ? "Hola Beekery, ¿me podéis guardar un pan para el " + data.dayNames[day] + "? (" + breads.join(", ") + ")"
            : "Hola Beekery, ¿me podéis guardar un pan para el martes?";
          wa.href = "https://wa.me/" + data.whatsapp + "?text=" + encodeURIComponent(txt);
        }
        stage.classList.remove("is-swapping");
      };
      if (animate && !reduce) { stage.classList.add("is-swapping"); setTimeout(apply, 200); } else apply();
    }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      if (focus) tab.focus();
      render(parseInt(tab.getAttribute("data-d"), 10), true);
    }

    tabs.forEach(function (t, i) {
      var d = parseInt(t.getAttribute("data-d"), 10);
      t.setAttribute("aria-label", cap(data.dayNames[d]));
      if (d === NOW.day) t.classList.add("is-today");
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });

    var first = tabs.filter(function (t) { return parseInt(t.getAttribute("data-d"), 10) === FOCUS.day; })[0] || tabs[0];
    tabs.forEach(function (t) { var on = t === first; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
    render(FOCUS.day, false);

    // Franja del hero
    var hl = $("[data-hero-today-label]"), hlist = $("[data-hero-today-list]");
    if (hl && hlist && data.agenda[FOCUS.day]) {
      var w = whenLabel(FOCUS.day);
      hl.textContent = w + " en el horno" + (/^Los/.test(w) ? "" : " · " + data.dayNames[FOCUS.day]);
      hlist.textContent = data.agenda[FOCUS.day].join(" · ");
    }

    var row = $('[data-hours] [data-row="' + NOW.day + '"]');
    if (row) row.classList.add("is-today");
  }

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $("[data-nav]"), burger = $("[data-burger]"), sheet = $("[data-sheet]");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      if (sheet) sheet.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (burger && sheet) {
      burger.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
      $$("a", sheet).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); burger.focus(); } });
    }

    if (!("IntersectionObserver" in window)) return;
    var links = $$(".nav-links a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { io.observe(s); });
  }

  /* ---------- La carta: pestañas + tarjetas de la vitrina ---------- */
  function initCarta() {
    var tabs = $$("[data-carta-tabs] [role=tab]");
    if (!tabs.length) return;
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    $$("[data-open]").forEach(function (card) {
      card.addEventListener("click", function () {
        var k = card.getAttribute("data-open");
        var t = tabs.filter(function (x) { return x.getAttribute("data-k") === k; })[0];
        if (t) select(t);
      });
    });
  }

  /* ---------- Encargo por WhatsApp ---------- */
  function initOrder() {
    var form = $("[data-order]");
    if (!form || !data.whatsapp) return;
    var list = $("[data-order-lines]", form), add = $("[data-order-add]", form);
    var blank = $("[data-order-line]", list).cloneNode(true);

    /* Tipos de encargo: salen de los optgroup del HTML. Con JS se elige primero
       el tipo y luego el producto; sin JS queda la lista entera agrupada. */
    var GROUPS = $$("optgroup", blank);
    function groupOf(line) { return GROUPS[$('[name="tipo"]', line).selectedIndex]; }
    function product(line) { var s = $('[name="producto"]', line); return s.options[s.selectedIndex]; }
    function setGroup(line, i) {
      var g = GROUPS[i], sel = $('[name="producto"]', line), qty = $('[name="cantidad"]', line), free = g.hasAttribute("data-libre");
      $('[name="tipo"]', line).selectedIndex = i;
      sel.innerHTML = g.innerHTML;
      $("[data-order-cual]", line).hidden = free;
      $("[data-order-cuantas]", line).hidden = free;
      $("[data-order-cuantas] > span", line).textContent = cap(g.getAttribute("data-unidad") || "");
      qty.value = g.getAttribute("data-inicio") || 1;
      syncDays();
    }
    function setupLine(line, i) {
      var tipo = $('[name="tipo"]', line);
      GROUPS.forEach(function (g) { tipo.add(new Option(g.label)); });
      $("[data-order-tipo]", line).hidden = false;
      setGroup(line, i);
    }
    // Panes con día de horno: lo dice bajo la línea y avisa si no cuadra con la fecha
    function bakeDays(line) {
      var d = product(line).getAttribute("data-dias");
      return d ? d.split(" ").map(Number) : null;
    }
    function dayList(days) {
      var n = days.map(function (d) { return data.dayNames[d] + (d % 6 ? "" : "s"); });
      return "los " + (n.length > 1 ? n.slice(0, -1).join(", ") + " y " + n[n.length - 1] : n[0]);
    }
    function syncDays() {
      var v = form.elements.fecha.value, day = v ? new Date(v + "T12:00:00").getDay() : -1, free = false;
      getLines().forEach(function (line) {
        var p = $("[data-order-dias]", line), days = bakeDays(line), miss = !!days && day >= 0 && days.indexOf(day) < 0;
        if (groupOf(line).hasAttribute("data-libre")) free = true;
        p.hidden = !days;
        p.classList.toggle("is-miss", miss);
        p.textContent = days ? "Sale del horno " + dayList(days) + (miss ? ". Cambia el día o elige otro pan." : ".") : "";
      });
      $("[data-order-opcional]", form).textContent = free ? "(cuéntanos qué necesitas)" : "(opcional)";
      form.elements.notas.required = free;
      if (!free) form.elements.notas.closest(".field").classList.remove("is-invalid");
    }
    function getLines() { return $$("[data-order-line]", list); }
    // La × solo aparece cuando hay más de una línea: el pedido nunca queda vacío
    function syncLines() {
      var all = getLines();
      all.forEach(function (line) { $("[data-order-del]", line).hidden = all.length < 2; });
    }
    add.hidden = false;
    add.addEventListener("click", function () {
      var all = getLines(), used = all.map(function (line) { return product(line).value; });
      var line = blank.cloneNode(true);
      list.appendChild(line);
      // Mismo tipo que la última línea, con el primer producto que aún no está
      setupLine(line, GROUPS.indexOf(groupOf(all[all.length - 1])));
      var sel = $('[name="producto"]', line);
      for (var i = 0; i < sel.options.length; i++) {
        if (used.indexOf(sel.options[i].value) < 0) { sel.selectedIndex = i; break; }
      }
      syncDays();
      syncLines();
      $('[name="tipo"]', line).focus();
    });
    list.addEventListener("click", function (e) {
      var del = e.target.closest("[data-order-del]");
      if (!del) return;
      list.removeChild(del.closest("[data-order-line]"));
      syncLines();
      syncDays();
      add.focus();
    });
    list.addEventListener("change", function (e) {
      var line = e.target.closest("[data-order-line]");
      if (e.target.name === "tipo") setGroup(line, e.target.selectedIndex);
      else if (e.target.name === "producto") syncDays();
    });
    setupLine(getLines()[0], 0);

    form.elements.fecha.min = NOW.date;
    var fechaBtn = initCalendar();
    // El control que se ve y recibe el foco: en la fecha, el botón del calendario
    function control(el) { return el.name === "fecha" && fechaBtn ? fechaBtn : el; }

    // Días de cierre según lib/manifest.js: los de cada semana y los especiales
    function closedDay(v) {
      if (!v || v < form.elements.fecha.min || !data.hours) return "";
      if (hoursOn(v)) return "";
      if (special(v)) return "ese día cerramos";
      var day = new Date(v + "T12:00:00").getDay();
      return "los " + data.dayNames[day] + (day % 6 ? "" : "s") + " cerramos";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, closed = markClosed();
      var miss = $(".order-dias.is-miss", form);
      if (miss) { $('[name="producto"]', miss.closest("[data-order-line]")).focus(); ok = false; }
      ["fecha", "obrador", "nombre", "notas"].forEach(function (name) {
        var el = form.elements[name], field = el.closest(".field"), bad = (el.required && !el.value.trim()) || (name === "fecha" && !!closed);
        field.classList.toggle("is-invalid", bad);
        control(el).setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad && ok) { control(el).focus(); ok = false; }
      });
      if (!ok) return;

      var f = form.elements;
      var fecha = new Date(f.fecha.value + "T12:00:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" }).replace(",", "");
      var lines = [
        "Hola Beekery, soy " + f.nombre.value.trim() + ". Me gustaría encargar:"
      ];
      getLines().forEach(function (line) {
        var g = groupOf(line), n = $('[name="cantidad"]', line).value || "?", u = g.getAttribute("data-unidad");
        if (g.hasAttribute("data-libre")) lines.push("• Otra cosa (la explico en las notas)");
        else lines.push("• " + product(line).value + " · " + n + " " + (n === "1" ? (u === "raciones" ? "ración" : "unidad") : u));
      });
      lines.push("• Recogida: " + f.obrador.value + ", el " + fecha);
      if (f.notas.value.trim()) lines.push("• Notas: " + f.notas.value.trim());
      lines.push("¡Gracias!");
      window.open("https://wa.me/" + data.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
    $$("input, select, textarea", form).forEach(function (el) {
      el.addEventListener("input", function () { el.closest(".field").classList.remove("is-invalid"); control(el).removeAttribute("aria-invalid"); });
    });
    // Avisa al elegir el día, sin esperar a enviar
    function markClosed() {
      var el = form.elements.fecha, field = el.closest(".field"), closed = closedDay(el.value);
      if (closed) {
        $("span", field).setAttribute("data-error", closed);
        field.classList.add("is-invalid");
        control(el).setAttribute("aria-invalid", "true");
      } else $("span", field).removeAttribute("data-error");
      return closed;
    }
    form.elements.fecha.addEventListener("input", function () { markClosed(); syncDays(); });

    /* Calendario propio: tacha los días de cierre y marca los días en que sale
       del horno el pan elegido. Sin JS o sin popover queda el del navegador. */
    function initCalendar() {
      if (!("popover" in HTMLElement.prototype)) return null;
      var input = form.elements.fecha, title = $("span", input.closest(".field"));
      var btn = document.createElement("button"), cal = document.createElement("div");
      var view, cursor; // mes a la vista (AAAA-MM) y día con el foco
      input.type = "hidden";
      title.id = "fecha-label";
      btn.type = "button";
      btn.id = "fecha-btn";
      btn.className = "fecha-btn";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-labelledby", "fecha-label fecha-btn");
      input.after(btn);
      cal.className = "cal";
      cal.popover = "auto";
      cal.setAttribute("role", "dialog");
      cal.setAttribute("aria-label", "Elige el día");
      cal.innerHTML =
        '<div class="cal-head"><button type="button" data-cal-mes="-1" aria-label="Mes anterior"></button>' +
        '<p class="cal-mes" aria-live="polite"></p>' +
        '<button type="button" data-cal-mes="1" aria-label="Mes siguiente"></button></div>' +
        '<table role="grid"><thead><tr>' + [1, 2, 3, 4, 5, 6, 0].map(function (d) {
          return '<th scope="col" abbr="' + data.dayNames[d] + '">' + (d === 3 ? "x" : data.dayNames[d].charAt(0)) + "</th>";
        }).join("") + '</tr></thead><tbody></tbody></table>' +
        '<p class="cal-nota" aria-live="polite"></p>';
      form.appendChild(cal);
      btn.popoverTargetElement = cal;

      function utc(iso) { return new Date(iso + "T12:00:00Z"); }
      function text(iso, o) { o.timeZone = "UTC"; return utc(iso).toLocaleDateString("es-ES", o).replace(",", ""); }
      function move(iso, days) { var d = utc(iso); d.setUTCDate(d.getUTCDate() + days); return d.toISOString().slice(0, 10); }
      function moveMonth(iso, n) {
        var d = utc(iso.slice(0, 7) + "-01"), day = +iso.slice(8);
        d.setUTCMonth(d.getUTCMonth() + n + 1, 0);
        d.setUTCDate(Math.min(day, d.getUTCDate()));
        return d.toISOString().slice(0, 10);
      }
      function label() { btn.textContent = input.value ? text(input.value, { weekday: "short", day: "numeric", month: "long" }) : "Elige el día"; }

      function draw() {
        var first = view + "-01", bakes = getLines().map(bakeDays).filter(Boolean), rows = "", marks = false;
        var iso = move(first, -((utc(first).getUTCDay() + 6) % 7));
        for (var i = 0; i < 42; i++, iso = move(iso, 1)) {
          var day = utc(iso).getUTCDay(), past = iso < input.min, closed = !past && !!closedDay(iso), cls = [];
          var baked = !past && !closed && bakes.length > 0 && bakes.every(function (b) { return b.indexOf(day) >= 0; });
          if (iso.slice(0, 7) !== view) cls.push("is-out");
          if (past) cls.push("is-past");
          if (closed) cls.push("is-closed");
          if (baked) { cls.push("is-horno"); marks = true; }
          if (iso === NOW.date) cls.push("is-today");
          rows += (i % 7 ? "" : "<tr>") + '<td role="gridcell" aria-selected="' + (iso === input.value) + '"><button type="button" data-dia="' + iso + '" class="' + cls.join(" ") + '" tabindex="' + (iso === cursor ? 0 : -1) + '"' +
            (past || closed ? ' aria-disabled="true"' : "") + ' aria-label="' + text(iso, { weekday: "long", day: "numeric", month: "long" }) + (closed ? ", cerrado" : baked ? ", sale tu pan" : "") + '">' + +iso.slice(8) + "</button></td>" + (i % 7 === 6 ? "</tr>" : "");
        }
        $("tbody", cal).innerHTML = rows;
        $(".cal-mes", cal).textContent = text(first, { month: "long" }) + " " + view.slice(0, 4);
        $('[data-cal-mes="-1"]', cal).disabled = view <= input.min.slice(0, 7);
        note(marks ? "Con punto, los días que sale tu pan. Tachados, los que cerramos." : "Tachados, los días que cerramos.");
      }
      function note(t) { $(".cal-nota", cal).textContent = t; }
      function go(iso, focus) {
        cursor = iso < input.min ? input.min : iso;
        view = cursor.slice(0, 7);
        draw();
        if (focus) $('[data-dia="' + cursor + '"]', cal).focus({ preventScroll: true });
      }
      // Debajo del campo; si no cabe, encima; y si tampoco, dentro de la pantalla
      function place() {
        var r = btn.getBoundingClientRect(), w = cal.offsetWidth, h = cal.offsetHeight, vw = root.clientWidth, vh = window.innerHeight;
        var top = r.bottom + 8;
        if (top + h > vh - 8) top = r.top - 8 - h >= 8 ? r.top - 8 - h : Math.max(8, vh - h - 8);
        cal.style.top = top + window.scrollY + "px";
        cal.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + window.scrollX + "px";
      }

      cal.addEventListener("beforetoggle", function (e) {
        if (e.newState !== "open") return;
        var next = nextOpen();
        go(input.value || (CLOSED_FOR_TODAY && next ? dateIn(next.offset) : NOW.date));
      });
      cal.addEventListener("toggle", function (e) {
        var open = e.newState === "open";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) place();
        cal.classList.toggle("is-placed", open);
        if (open) go(cursor, true); // ya visible: oculto no recibiría el foco
      });
      window.addEventListener("resize", function () { if (cal.classList.contains("is-placed")) place(); });
      cal.addEventListener("click", function (e) {
        var mes = e.target.closest("[data-cal-mes]"), dia = e.target.closest("[data-dia]");
        if (mes) go(moveMonth(cursor, +mes.getAttribute("data-cal-mes")));
        if (!dia) return;
        var iso = dia.getAttribute("data-dia");
        if (iso < input.min) return;
        if (closedDay(iso)) { note(cap(text(iso, { weekday: "long", day: "numeric", month: "long" })) + ": cerramos. Elige otro día."); return; }
        input.value = iso;
        label();
        input.dispatchEvent(new Event("input", { bubbles: true }));
        cal.hidePopover();
        btn.focus({ preventScroll: true });
      });
      cal.addEventListener("keydown", function (e) {
        if (!e.target.closest("[data-dia]")) return;
        var dow = (utc(cursor).getUTCDay() + 6) % 7;
        var to = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -dow, End: 6 - dow }[e.key];
        if (to !== undefined) { e.preventDefault(); go(move(cursor, to), true); }
        else if (e.key === "PageUp" || e.key === "PageDown") { e.preventDefault(); go(moveMonth(cursor, e.key === "PageUp" ? -1 : 1), true); }
      });
      btn.setAttribute("aria-expanded", "false");
      label();
      return btn;
    }
  }

  /* ---------- Apariciones ---------- */
  function initReveals() {
    var sel = [
      ".hoy-head > *", ".hoy-board", ".vitrina-head > *", ".shelf > .card", ".carta",
      ".band-panel > *:not(.vert)", ".visita > .duo", ".visita-intro", ".obr", ".visita-extra > *"
    ].join(",");
    var items = $$(sel);
    if (reduce || !("IntersectionObserver" in window)) return;
    items.forEach(function (el) { el.classList.add("rv"); });
    $$(".shelf > .card").forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 110 + "ms"; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { items.forEach(function (el) { el.classList.add("is-in"); }); }, 7000);
  }

  /* ---------- Movimiento ligado al scroll ---------- */
  function initScroll() {
    if (reduce || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // La hogaza se acerca un poco al salir del hero
    var loaf = $(".hero-bread");
    if (loaf) {
      gsap.to(loaf, { rotate: 10, yPercent: 8, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }
    // Las palabras gigantes de las bandas se deslizan al cruzar la pantalla
    $$("[data-drift]").forEach(function (w, i) {
      var dir = i % 2 ? -1 : 1;
      gsap.fromTo(w, { xPercent: 6 * dir }, { xPercent: -6 * dir, ease: "none",
        scrollTrigger: { trigger: w.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });
    // Fotos de las bandas con un parallax suave
    $$(".band-photo img").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none",
        scrollTrigger: { trigger: img.closest(".band"), start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  function boot() {
    safe(initStatus, "status");
    safe(initSedes, "sedes");
    safe(initHoy, "hoy");
    safe(initNav, "nav");
    safe(initCarta, "carta");
    safe(initOrder, "order");
    safe(initReveals, "reveals");
    safe(initScroll, "scroll");
    safe(function () { $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); }); }, "year");
    requestAnimationFrame(function () { root.classList.add("is-ready"); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
