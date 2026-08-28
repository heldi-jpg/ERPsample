/* ==========================================================================
   Nusantara ERP — shell, komponen UI, dan chart (tanpa dependensi eksternal)
   ========================================================================== */
(function () {
  "use strict";

  const ERP = window.ERP;
  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const el = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* --- Formatters -------------------------------------------------------- */
  const nf = new Intl.NumberFormat("id-ID");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"];

  const fmt = {
    num: (n, d) => n.toLocaleString("id-ID", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }),
    idr: (n) => "Rp " + nf.format(Math.round(n)),
    /** Rp 1,28 M / Rp 486 jt — ringkas untuk kolom tabel & KPI */
    idrShort(n) {
      const a = Math.abs(n);
      if (a >= 1e12) return "Rp " + fmt.num(n / 1e12, 2) + " T";
      if (a >= 1e9)  return "Rp " + fmt.num(n / 1e9, 2) + " M";
      if (a >= 1e6)  return "Rp " + fmt.num(n / 1e6, 0) + " jt";
      if (a >= 1e3)  return "Rp " + fmt.num(n / 1e3, 0) + " rb";
      return "Rp " + fmt.num(n);
    },
    date(iso) {
      const d = new Date(iso + "T00:00:00");
      if (isNaN(d)) return iso;
      return String(d.getDate()).padStart(2, "0") + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
    },
    pct: (n, d) => fmt.num(n, d === undefined ? 1 : d) + "%"
  };

  /* --- Icons (16px, stroke) ---------------------------------------------- */
  const P = {
    home:    '<path d="M2.5 6.8 8 2.5l5.5 4.3V13a.7.7 0 0 1-.7.7H10V9.5H6v4.2H3.2a.7.7 0 0 1-.7-.7Z"/>',
    cart:    '<path d="M1.8 2.2h1.9l1.8 7.6h6.3l1.6-5.4H4.3"/><circle cx="6.4" cy="12.6" r="1.1"/><circle cx="11.6" cy="12.6" r="1.1"/>',
    truck:   '<path d="M1.5 3.6h7.7v7H1.5zM9.2 6h2.6l2.2 2.3v2.3H9.2z"/><circle cx="4.4" cy="12" r="1.2"/><circle cx="11.3" cy="12" r="1.2"/>',
    box:     '<path d="M8 1.9 14 5v6L8 14.1 2 11V5Z"/><path d="M2 5l6 3.1L14 5M8 8.1v6"/>',
    users:   '<circle cx="6" cy="5.4" r="2.4"/><path d="M1.8 13.4c0-2.4 1.9-4 4.2-4s4.2 1.6 4.2 4"/><path d="M10.6 3.4a2.4 2.4 0 0 1 0 4.6M11.4 9.8c1.6.4 2.8 1.7 2.8 3.6"/>',
    chart:   '<path d="M2 13.6h12M4.4 11V6.6M7.5 11V3.2M10.6 11V8.1M13 11V5"/>',
    doc:     '<path d="M4 1.9h5l3 3v9.2H4Z"/><path d="M9 1.9v3.1h3M6 8.6h4M6 11h4"/>',
    factory: '<path d="M2 13.6V6.4l3.6 2.3V6.4l3.6 2.3V3.2h3.2l1 10.4Z"/>',
    search:  '<circle cx="7" cy="7" r="4.4"/><path d="m10.4 10.4 3 3"/>',
    bell:    '<path d="M4 6.6a4 4 0 1 1 8 0c0 3 1 3.9 1 3.9H3s1-.9 1-3.9Z"/><path d="M6.6 12.7a1.6 1.6 0 0 0 2.8 0"/>',
    grid:    '<rect x="2" y="2" width="4.6" height="4.6" rx="1"/><rect x="9.4" y="2" width="4.6" height="4.6" rx="1"/><rect x="2" y="9.4" width="4.6" height="4.6" rx="1"/><rect x="9.4" y="9.4" width="4.6" height="4.6" rx="1"/>',
    menu:    '<path d="M2.4 4.2h11.2M2.4 8h11.2M2.4 11.8h11.2"/>',
    close:   '<path d="m4 4 8 8M12 4l-8 8"/>',
    check:   '<path d="m3 8.4 3.2 3.2L13 4.8"/>',
    plus:    '<path d="M8 3.2v9.6M3.2 8h9.6"/>',
    down:    '<path d="M8 3.2v8.4M4.6 8.6 8 12l3.4-3.4"/>',
    filter:  '<path d="M2 3.4h12L9.4 8.6v4.2L6.6 11.4V8.6Z"/>',
    refresh: '<path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.7"/><path d="M13.4 2.4v3h-3"/>',
    inbox:   '<path d="M2 8.4 3.6 2.6h8.8L14 8.4v5H2Z"/><path d="M2 8.4h3.4l.9 1.8h3.4l.9-1.8H14"/>'
  };
  const icon = (name, size) => {
    const s = size || 16;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" ' +
      'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  };

  /* --- Navigation model --------------------------------------------------- */
  const openSO = ERP.salesOrders.filter((o) => o.status === "Terbuka" || o.status === "Diproses").length;
  const openPO = ERP.purchaseOrders.filter((o) => o.status !== "Diterima").length;
  const lowStock = ERP.inventory.filter((m) => m.stock < m.reorder).length;

  const NAV = [
    { section: "Umum", items: [
      { id: "home", label: "Beranda", href: "index.html", icon: "home" }
    ]},
    { section: "Penjualan & Distribusi", items: [
      { id: "sales-orders", label: "Pesanan Penjualan", href: "sales-orders.html", icon: "cart", count: openSO },
      { id: "business-partners", label: "Mitra Bisnis", href: "business-partners.html", icon: "users" }
    ]},
    { section: "Pengadaan & Logistik", items: [
      { id: "purchase-orders", label: "Pesanan Pembelian", href: "purchase-orders.html", icon: "truck", count: openPO },
      { id: "inventory", label: "Persediaan", href: "inventory.html", icon: "box", count: lowStock }
    ]},
    { section: "Keuangan", items: [
      { id: "finance", label: "Ikhtisar Keuangan", href: "finance.html", icon: "chart" }
    ]}
  ];

  /* --- Shell -------------------------------------------------------------- */
  function buildShell(pageId) {
    const u = ERP.company.user;

    const shellbar = el(
      '<header class="shellbar">' +
        '<button class="shellbar__burger" type="button" aria-label="Tampilkan/sembunyikan menu">' + icon("menu") + "</button>" +
        '<a class="shellbar__brand" href="index.html">' +
          '<span class="shellbar__logo">N</span>' +
          '<span class="shellbar__title">Nusantara ERP</span>' +
        "</a>" +
        '<span class="shellbar__sub">' + esc(ERP.company.name) + " · Klien " + esc(ERP.company.client) + "</span>" +
        '<span class="shellbar__spacer"></span>' +
        '<div class="shellbar__search">' + icon("search") +
          '<input type="search" placeholder="Cari pesanan, material, mitra…" aria-label="Pencarian global">' +
        "</div>" +
        '<button class="shellbar__action" type="button" aria-label="Notifikasi">' + icon("bell") + '<span class="dot"></span></button>' +
        '<button class="shellbar__action" type="button" aria-label="Semua aplikasi">' + icon("grid") + "</button>" +
        '<span class="avatar" title="' + esc(u.name + " — " + u.role) + '">' + esc(u.initials) + "</span>" +
      "</header>"
    );

    const nav = NAV.map((group) =>
      '<li class="sidenav__label">' + esc(group.section) + "</li>" +
      group.items.map((it) =>
        '<li><a class="navitem' + (it.id === pageId ? " is-active" : "") + '" href="' + it.href + '" title="' + esc(it.label) + '">' +
          icon(it.icon) + "<span>" + esc(it.label) + "</span>" +
          (it.count ? '<span class="navitem__count">' + it.count + "</span>" : "") +
        "</a></li>"
      ).join("")
    ).join("");

    const body = el('<div class="shell__body"><nav class="sidenav" aria-label="Navigasi utama"><ul>' + nav + "</ul></nav></div>");

    const main = el('<main class="main" id="main"></main>');
    const page = $(".page");
    if (page) main.appendChild(page);
    body.appendChild(main);

    const shell = el('<div class="shell"></div>');
    shell.appendChild(shellbar);
    shell.appendChild(body);
    document.body.prepend(shell);

    /* Toggle sidenav — status disimpan agar konsisten antar halaman */
    const KEY = "erp.nav.collapsed";
    if (localStorage.getItem(KEY) === "1") body.classList.add("is-collapsed");
    $(".shellbar__burger", shellbar).addEventListener("click", () => {
      body.classList.toggle("is-collapsed");
      localStorage.setItem(KEY, body.classList.contains("is-collapsed") ? "1" : "0");
    });

    /* Aksi shellbar yang belum berfungsi di demo */
    $$(".shellbar__action", shellbar).forEach((b) =>
      b.addEventListener("click", () => toast("Fitur ini belum aktif pada data contoh.")));

    /* Pencarian global → diteruskan ke daftar aktif bila ada */
    const search = $(".shellbar__search input", shellbar);
    search.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const q = search.value.trim();
      if (ERP.activeList) { ERP.activeList.search(q); toast('Menyaring daftar dengan kata kunci "' + q + '".'); }
      else if (q) { toast("Pencarian global belum tersedia pada data contoh."); }
    });
  }

  /* --- Toast -------------------------------------------------------------- */
  function toast(msg) {
    let host = $(".toaster");
    if (!host) { host = el('<div class="toaster" role="status" aria-live="polite"></div>'); document.body.appendChild(host); }
    const t = el('<div class="toast">' + icon("check") + "<span>" + esc(msg) + "</span></div>");
    host.appendChild(t);
    setTimeout(() => { t.style.transition = "opacity .2s ease"; t.style.opacity = "0"; setTimeout(() => t.remove(), 220); }, 2600);
  }

  /* --- Detail panel ------------------------------------------------------- */
  const panelAPI = (() => {
    let scrim, panel, lastFocus;

    function ensure() {
      if (panel) return;
      scrim = el('<div class="scrim"></div>');
      panel = el(
        '<aside class="panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" tabindex="-1">' +
          '<div class="panel__head">' +
            "<div>" +
              '<div class="panel__eyebrow"></div>' +
              '<h2 class="panel__title" id="panel-title"></h2>' +
              '<div class="panel__sub"></div>' +
            "</div>" +
            '<button class="panel__close" type="button" aria-label="Tutup panel">' + icon("close") + "</button>" +
          "</div>" +
          '<div class="panel__body"></div>' +
          '<div class="panel__foot">' +
            '<button class="btn btn--sm" type="button" data-act="print">Cetak</button>' +
            '<button class="btn btn--sm btn--primary" type="button" data-act="open">Buka dokumen</button>' +
          "</div>" +
        "</aside>"
      );
      document.body.append(scrim, panel);
      scrim.addEventListener("click", close);
      $(".panel__close", panel).addEventListener("click", close);
      $$(".panel__foot button", panel).forEach((b) =>
        b.addEventListener("click", () => toast("Aksi dokumen belum aktif pada data contoh.")));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    }

    function open(cfg) {
      ensure();
      lastFocus = document.activeElement;
      $(".panel__eyebrow", panel).textContent = cfg.eyebrow || "";
      $(".panel__title", panel).textContent = cfg.title || "";
      $(".panel__sub", panel).innerHTML = cfg.sub || "";
      $(".panel__body", panel).innerHTML = cfg.body || "";
      $(".panel__body", panel).scrollTop = 0;
      scrim.classList.add("is-open");
      panel.classList.add("is-open");
      panel.focus();
    }

    function close() {
      if (!panel) return;
      scrim.classList.remove("is-open");
      panel.classList.remove("is-open");
      $$(".table tbody tr.is-selected").forEach((r) => r.classList.remove("is-selected"));
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    return { open, close };
  })();

  /* --- Badge -------------------------------------------------------------- */
  const badge = (label) =>
    '<span class="badge badge--' + (ERP.statusTone[label] || "idle") + '">' + esc(label) + "</span>";

  const bar = (pct, tone) =>
    '<span class="bar"><span class="bar__fill' + (tone ? " bar__fill--" + tone : "") +
    '" style="width:' + Math.max(0, Math.min(100, pct)) + '%"></span></span>';

  /* --- List view (filter + search + sort + paging) ------------------------ */
  class ListView {
    constructor(root, cfg) {
      this.root = typeof root === "string" ? $(root) : root;
      this.cfg = cfg;
      this.state = { q: "", filter: cfg.filters ? cfg.filters[0].value : null, sort: cfg.defaultSort || null, dir: cfg.defaultDir || "asc", page: 1 };
      this.pageSize = cfg.pageSize || 10;
      this.build();
      this.render();
      ERP.activeList = this;
    }

    /* ---- markup rangka ---- */
    build() {
      const c = this.cfg;
      const chips = (c.filters || []).map((f) =>
        '<button class="chip" type="button" data-filter="' + esc(f.value) + '">' + esc(f.label) +
        ' <span class="chip__count"></span></button>').join("");

      this.root.innerHTML =
        '<div class="filterbar">' +
          '<div class="filterbar__group">' + chips + "</div>" +
          '<span class="filterbar__spacer"></span>' +
          '<div class="searchwrap">' + icon("search") +
            '<input class="input input--search" type="search" placeholder="' + esc(c.searchPlaceholder || "Cari…") + '" aria-label="Cari dalam daftar">' +
          "</div>" +
          '<button class="btn btn--sm" type="button" data-act="reset">' + icon("refresh") + " Atur ulang</button>" +
        "</div>" +
        '<div class="tablewrap">' +
          '<div class="tablescroll"><table class="table"><thead><tr>' +
            c.columns.map((col, i) =>
              '<th data-col="' + i + '"' + (col.sortable === false ? "" : ' class="is-sortable"') +
              (col.align === "right" ? ' style="text-align:right"' : "") + ">" + esc(col.label) +
              (col.sortable === false ? "" : '<span class="sort"></span>') + "</th>").join("") +
          "</tr></thead><tbody></tbody></table></div>" +
          '<div class="tablefoot"><span class="tablefoot__info"></span><div class="pager"></div></div>' +
        "</div>";

      this.tbody = $("tbody", this.root);
      this.info  = $(".tablefoot__info", this.root);
      this.pager = $(".pager", this.root);

      $$(".chip", this.root).forEach((chip) =>
        chip.addEventListener("click", () => { this.state.filter = chip.dataset.filter; this.state.page = 1; this.render(); }));

      const input = $(".input--search", this.root);
      let timer;
      input.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => { this.state.q = input.value.trim().toLowerCase(); this.state.page = 1; this.render(); }, 140);
      });

      $('[data-act="reset"]', this.root).addEventListener("click", () => {
        input.value = "";
        this.state = { q: "", filter: this.cfg.filters ? this.cfg.filters[0].value : null,
                       sort: this.cfg.defaultSort || null, dir: this.cfg.defaultDir || "asc", page: 1 };
        this.render();
      });

      $$("th.is-sortable", this.root).forEach((th) =>
        th.addEventListener("click", () => {
          const col = this.cfg.columns[+th.dataset.col];
          const key = col.sortKey || col.key;
          if (this.state.sort === key) this.state.dir = this.state.dir === "asc" ? "desc" : "asc";
          else { this.state.sort = key; this.state.dir = col.align === "right" ? "desc" : "asc"; }
          this.state.page = 1;
          this.render();
        }));
    }

    search(q) {
      $(".input--search", this.root).value = q;
      this.state.q = q.trim().toLowerCase();
      this.state.page = 1;
      this.render();
    }

    /* ---- data pipeline ---- */
    rows() {
      const c = this.cfg, s = this.state;
      let rows = c.rows.slice();

      const f = (c.filters || []).find((x) => x.value === s.filter);
      if (f && f.test) rows = rows.filter(f.test);

      if (s.q) {
        const keys = c.searchKeys || Object.keys(rows[0] || {});
        rows = rows.filter((r) => keys.some((k) => String(r[k] ?? "").toLowerCase().includes(s.q)));
      }

      if (s.sort) {
        const dir = s.dir === "asc" ? 1 : -1;
        rows.sort((a, b) => {
          const x = a[s.sort], y = b[s.sort];
          if (typeof x === "number" && typeof y === "number") return (x - y) * dir;
          return String(x).localeCompare(String(y), "id") * dir;
        });
      }
      return rows;
    }

    render() {
      const c = this.cfg, s = this.state;

      (c.filters || []).forEach((f) => {
        const chip = $('.chip[data-filter="' + f.value + '"]', this.root);
        chip.classList.toggle("is-active", f.value === s.filter);
        $(".chip__count", chip).textContent = f.test ? c.rows.filter(f.test).length : c.rows.length;
      });

      $$("th", this.root).forEach((th) => {
        const col = c.columns[+th.dataset.col];
        const key = col.sortKey || col.key;
        const on = s.sort === key;
        th.classList.toggle("is-sorted", on);
        const mark = $(".sort", th);
        if (mark) mark.textContent = on ? (s.dir === "asc" ? "▲" : "▼") : "";
      });

      const all = this.rows();
      const pages = Math.max(1, Math.ceil(all.length / this.pageSize));
      s.page = Math.min(s.page, pages);
      const slice = all.slice((s.page - 1) * this.pageSize, s.page * this.pageSize);

      if (!slice.length) {
        this.tbody.innerHTML = '<tr><td colspan="' + c.columns.length + '"><div class="empty">' +
          icon("inbox", 30) + '<div class="empty__title">Tidak ada data</div>' +
          "<div>Ubah kata kunci atau atur ulang penyaring.</div></div></td></tr>";
      } else {
        this.tbody.innerHTML = slice.map((row, i) =>
          '<tr data-i="' + i + '">' + c.columns.map((col) =>
            "<td" + (col.align === "right" ? ' class="num"' : col.cls ? ' class="' + col.cls + '"' : "") + ">" +
            (col.render ? col.render(row) : esc(row[col.key] ?? "")) + "</td>").join("") + "</tr>").join("");

        if (c.detail) {
          $$("tr", this.tbody).forEach((tr, i) =>
            tr.addEventListener("click", () => {
              $$("tr", this.tbody).forEach((r) => r.classList.remove("is-selected"));
              tr.classList.add("is-selected");
              panelAPI.open(c.detail(slice[i]));
            }));
        }
      }

      const from = all.length ? (s.page - 1) * this.pageSize + 1 : 0;
      this.info.textContent = "Menampilkan " + from + "–" + Math.min(s.page * this.pageSize, all.length) +
        " dari " + all.length + " " + (c.unit || "entri");

      let btns = '<button type="button" data-p="' + (s.page - 1) + '"' + (s.page === 1 ? " disabled" : "") + ">‹</button>";
      for (let p = 1; p <= pages; p++) {
        if (pages > 7 && p !== 1 && p !== pages && Math.abs(p - s.page) > 1) {
          if (Math.abs(p - s.page) === 2) btns += '<button type="button" disabled>…</button>';
          continue;
        }
        btns += '<button type="button" data-p="' + p + '"' + (p === s.page ? ' class="is-active"' : "") + ">" + p + "</button>";
      }
      btns += '<button type="button" data-p="' + (s.page + 1) + '"' + (s.page === pages ? " disabled" : "") + ">›</button>";
      this.pager.innerHTML = btns;
      $$("button[data-p]", this.pager).forEach((b) =>
        b.addEventListener("click", () => { s.page = +b.dataset.p; this.render(); $(".main").scrollTop = 0; }));
    }
  }

  /* --- Charts (SVG murni) -------------------------------------------------- */
  const BLUES = ["#0a6ed1", "#4aa1e8", "#91c8f2", "#bcdcf7", "#d8ebfb"];

  const charts = {
    /** Garis kecil untuk kartu KPI */
    sparkline(values, w, h) {
      w = w || 96; h = h || 26;
      const max = Math.max(...values), min = Math.min(...values), span = max - min || 1;
      const pts = values.map((v, i) =>
        [(i / (values.length - 1)) * (w - 2) + 1, h - 2 - ((v - min) / span) * (h - 5)]);
      const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
      return '<svg class="kpi__spark" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '" fill="none" aria-hidden="true">' +
        '<path d="' + d + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="' + pts[pts.length - 1][0].toFixed(1) + '" cy="' + pts[pts.length - 1][1].toFixed(1) +
        '" r="2.4" fill="#fff" stroke="currentColor" stroke-width="1.6"/></svg>';
    },

    /** Garis + area, mis. tren pendapatan */
    lineArea(labels, values, unit) {
      const W = 620, H = 210, pad = { l: 44, r: 12, t: 14, b: 26 };
      const max = Math.max(...values) * 1.15 || 1;
      const x = (i) => pad.l + (i / (labels.length - 1)) * (W - pad.l - pad.r);
      const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b);

      let grid = "", ticks = "";
      for (let g = 0; g <= 4; g++) {
        const v = (max / 4) * g, yy = y(v);
        grid += '<line class="grid-line" x1="' + pad.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + yy.toFixed(1) + '"/>';
        ticks += '<text class="axis-text" x="' + (pad.l - 8) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end">' + fmt.num(v, 0) + "</text>";
      }
      const line = values.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
      const area = line + " L" + x(values.length - 1).toFixed(1) + " " + (H - pad.b) + " L" + pad.l + " " + (H - pad.b) + " Z";
      const dots = values.map((v, i) => '<circle class="dot" cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="3.2"/>').join("");
      const xlab = labels.map((l, i) =>
        '<text class="axis-text" x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(l) + "</text>").join("");

      return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Grafik tren ' + esc(unit || "") + '">' +
        '<defs><linearGradient id="areaFade" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#0a6ed1" stop-opacity=".22"/>' +
          '<stop offset="100%" stop-color="#0a6ed1" stop-opacity="0"/></linearGradient></defs>' +
        grid + ticks + '<path class="area" d="' + area + '"/><path class="line" d="' + line + '"/>' + dots + xlab + "</svg>";
    },

    /** Batang berkelompok, mis. pendapatan vs biaya */
    groupedBars(labels, a, b, nameA, nameB) {
      const W = 620, H = 220, pad = { l: 44, r: 12, t: 14, b: 34 };
      const max = Math.max(...a, ...b) * 1.15 || 1;
      const slot = (W - pad.l - pad.r) / labels.length;
      const bw = Math.min(18, slot / 3.2);
      const y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b);

      let grid = "", ticks = "", bars = "", xlab = "";
      for (let g = 0; g <= 4; g++) {
        const v = (max / 4) * g, yy = y(v);
        grid += '<line class="grid-line" x1="' + pad.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + yy.toFixed(1) + '"/>';
        ticks += '<text class="axis-text" x="' + (pad.l - 8) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end">' + fmt.num(v, 0) + "</text>";
      }
      labels.forEach((l, i) => {
        const cx = pad.l + slot * i + slot / 2;
        const y1 = y(a[i]), y2 = y(b[i]);
        bars += '<rect class="bar-a" x="' + (cx - bw - 2).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) +
                '" height="' + (H - pad.b - y1).toFixed(1) + '" rx="3"><title>' + esc(nameA) + ": " + fmt.num(a[i], 1) + "</title></rect>";
        bars += '<rect class="bar-b" x="' + (cx + 2).toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + bw.toFixed(1) +
                '" height="' + (H - pad.b - y2).toFixed(1) + '" rx="3"><title>' + esc(nameB) + ": " + fmt.num(b[i], 1) + "</title></rect>";
        xlab += '<text class="axis-text" x="' + cx.toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle">' + esc(l) + "</text>";
      });

      return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Perbandingan ' + esc(nameA) + " dan " + esc(nameB) + '">' +
        grid + ticks + bars + xlab + "</svg>";
    },

    /** Donat + legenda */
    donut(items, centerLabel, centerValue) {
      const total = items.reduce((s, i) => s + i.value, 0) || 1;
      const r = 54, C = 2 * Math.PI * r;
      let off = 0;
      const rings = items.map((it, i) => {
        const len = (it.value / total) * C;
        const seg = '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="' + BLUES[i % BLUES.length] +
          '" stroke-width="20" stroke-dasharray="' + len.toFixed(2) + " " + (C - len).toFixed(2) +
          '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 80 80)"><title>' +
          esc(it.label) + ": " + fmt.pct((it.value / total) * 100) + "</title></circle>";
        off += len;
        return seg;
      }).join("");

      const legend = items.map((it, i) =>
        '<li><span class="swatch" style="background:' + BLUES[i % BLUES.length] + '"></span>' + esc(it.label) +
        '<span class="val">' + fmt.pct((it.value / total) * 100) + "</span></li>").join("");

      return '<div class="u-flex" style="gap:22px;flex-wrap:wrap;justify-content:center">' +
        '<svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Komposisi ' + esc(centerLabel || "") + '">' +
          rings +
          '<text x="80" y="75" text-anchor="middle" font-size="11" fill="#5b7085" font-family="inherit">' + esc(centerLabel || "") + "</text>" +
          '<text x="80" y="95" text-anchor="middle" font-size="17" font-weight="700" fill="#1d2d3e" font-family="inherit">' + esc(centerValue || "") + "</text>" +
        "</svg>" +
        '<ul class="legend" style="flex-direction:column;gap:9px;min-width:190px">' + legend + "</ul></div>";
    },

    /** Batang horizontal berlabel, mis. umur piutang */
    hbars(items, formatter) {
      const max = Math.max(...items.map((i) => i.value)) || 1;
      return '<ul class="stacklist">' + items.map((it) =>
        '<li><div class="stacklist__main">' +
          '<div class="stacklist__title">' + esc(it.label) + "</div>" +
          '<div style="margin-top:7px">' + bar((it.value / max) * 100, it.tone === "good" ? "good" : it.tone === "warn" ? "warn" : it.tone === "bad" ? "bad" : null) + "</div>" +
        '</div><span class="stacklist__value">' + (formatter ? formatter(it.value) : fmt.num(it.value)) + "</span></li>").join("") + "</ul>";
    }
  };

  /* --- Boot --------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    buildShell(document.body.dataset.page);
    const init = ERP.pages && ERP.pages[document.body.dataset.page];
    if (init) init();
  });

  /* --- Public API ---------------------------------------------------------- */
  Object.assign(ERP, { $, $$, el, esc, fmt, icon, badge, bar, toast, charts, ListView, panel: panelAPI });
})();
