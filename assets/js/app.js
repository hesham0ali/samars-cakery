(function () {
  'use strict';
  var SC = window.SC;

  /* ---------- theme ---------- */
  var KEY = 'sc-theme';
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var b = document.querySelector('[data-theme-toggle]');
    if (b) b.setAttribute('aria-label', t === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن');
  }
  try {
    var saved = localStorage.getItem(KEY);
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-theme-toggle]');
    if (!t) return;
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- helpers ---------- */
  function money(n) { return (n === null || n === undefined) ? 'السعر عند الطلب' : n + ' ' + SC.currency; }
  function wa(text) {
    return 'https://wa.me/' + SC.phone + '?text=' + encodeURIComponent('السلام عليكم، أريد: ' + text);
  }
  function byId(id) { return SC.products.filter(function (p) { return p.id === id; })[0]; }
  function imgPath(name) { return 'assets/img/' + name + '.webp'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  window.SCUtil = { money: money, wa: wa, byId: byId, imgPath: imgPath };

  function cardHTML(p) {
    var media = p.img
      ? '<img src="' + imgPath(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" width="900" height="1125">'
      : '<div class="ph">' + esc(p.name) + '</div>';
    var seasonal = p.tags.indexOf('seasonal') > -1 ? '<span class="tag">موسمي</span>' : '';
    var href = 'product.html?id=' + encodeURIComponent(p.id);
    return '<article class="card">' + seasonal +
      '<a href="' + href + '">' + media + '</a>' +
      '<div class="card-body">' +
        '<h3><a href="' + href + '">' + esc(p.name) + '</a></h3>' +
        '<p class="price">' + money(p.price) + ' · ' + esc(p.unit) + '</p>' +
        '<a class="btn btn--sm btn--block" href="' + wa(p.name) + '">اطلب عبر واتساب</a>' +
      '</div></article>';
  }
  window.SCUtil.cardHTML = cardHTML;

  /* ---------- featured grid (home) ---------- */
  var featured = document.querySelector('[data-featured]');
  if (featured) {
    var ids = featured.getAttribute('data-featured').split(',');
    featured.innerHTML = ids.map(function (id) {
      var p = byId(id.trim());
      return p ? cardHTML(p) : '';
    }).join('');
  }

  /* ---------- products page ---------- */
  var listEl = document.querySelector('[data-products]');
  if (listEl) {
    var filtersEl = document.querySelector('[data-filters]');
    var current = 'all';
    filtersEl.innerHTML = SC.categories.map(function (c) {
      return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' +
        (c.id === current) + '">' + esc(c.label) + '</button>';
    }).join('');
    function render() {
      var items = SC.products.filter(function (p) {
        return current === 'all' || p.tags.indexOf(current) > -1;
      });
      listEl.innerHTML = items.map(cardHTML).join('');
      Array.prototype.forEach.call(filtersEl.querySelectorAll('.chip'), function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === current));
      });
    }
    filtersEl.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      current = b.getAttribute('data-cat');
      render();
    });
    render();
  }

  /* ---------- product detail ---------- */
  var detail = document.querySelector('[data-detail]');
  if (detail) {
    var id = new URLSearchParams(location.search).get('id') || 'red-box';
    var p = byId(id) || SC.products[0];
    var gallery = (p.gallery || [p.img]).filter(Boolean);
    var sizes = p.sizes || null;
    var active = sizes ? Math.min(1, sizes.length - 1) : -1;
    var shot = 0;

    document.title = p.name + ' — Samar\'s Cakery';

    function price() { return sizes ? sizes[active].price : p.price; }
    function sizeLabel() { return sizes ? sizes[active].label : p.unit; }
    function orderText() { return p.name + (sizes ? ' — ' + sizeLabel() + ' (' + money(price()) + ')' : ''); }

    function paint() {
      detail.querySelector('[data-price]').textContent = money(price());
      var link = wa(orderText());
      Array.prototype.forEach.call(document.querySelectorAll('[data-order]'), function (a) { a.href = link; });
      var sb = document.querySelector('[data-sticky-label]');
      if (sb) sb.textContent = sizeLabel() + ' · ' + money(price());
      Array.prototype.forEach.call(detail.querySelectorAll('.size'), function (b, i) {
        b.setAttribute('aria-pressed', String(i === active));
      });
      var main = detail.querySelector('[data-main-img]');
      if (main && gallery.length) main.src = imgPath(gallery[shot]);
      Array.prototype.forEach.call(detail.querySelectorAll('.thumbs button'), function (b, i) {
        b.setAttribute('aria-pressed', String(i === shot));
      });
    }

    var catLabel = (SC.categories.filter(function (c) { return c.id !== 'all' && p.tags.indexOf(c.id) > -1; })[0] || {}).label;
    var eyebrow = detail.querySelector('[data-cat]');
    if (eyebrow && catLabel) eyebrow.textContent = catLabel;
    detail.querySelector('[data-name]').textContent = p.name;
    detail.querySelector('[data-desc]').textContent = p.desc;
    var crumb = document.querySelector('[data-crumb]'); if (crumb) crumb.textContent = p.name;

    var media = detail.querySelector('[data-media]');
    if (gallery.length) {
      media.innerHTML = '<img class="gallery-main" data-main-img src="' + imgPath(gallery[0]) +
        '" alt="' + esc(p.name) + '" width="900" height="900">' +
        (gallery.length > 1 ? '<div class="thumbs">' + gallery.map(function (g, i) {
          return '<button type="button" aria-pressed="' + (i === 0) + '" aria-label="صورة ' + (i + 1) + '">' +
            '<img src="' + imgPath(g) + '" alt="" loading="lazy" width="300" height="300"></button>';
        }).join('') + '</div>' : '');
      media.addEventListener('click', function (e) {
        var b = e.target.closest('.thumbs button');
        if (!b) return;
        shot = Array.prototype.indexOf.call(b.parentNode.children, b);
        paint();
      });
    } else {
      media.innerHTML = '<div class="ph gallery-main">' + esc(p.name) + '</div>';
    }

    var sizesEl = detail.querySelector('[data-sizes]');
    if (sizes) {
      sizesEl.innerHTML = sizes.map(function (s, i) {
        return '<button class="size" type="button" aria-pressed="' + (i === active) + '">' +
          esc(s.label) + '<small>' + money(s.price) + '</small></button>';
      }).join('');
      sizesEl.addEventListener('click', function (e) {
        var b = e.target.closest('.size');
        if (!b) return;
        active = Array.prototype.indexOf.call(sizesEl.children, b);
        paint();
      });
    } else {
      sizesEl.closest('[data-sizes-block]').hidden = true;
    }

    var similar = document.querySelector('[data-similar]');
    if (similar) {
      similar.innerHTML = SC.products.filter(function (o) {
        return o.id !== p.id && o.tags.some(function (t) { return p.tags.indexOf(t) > -1; });
      }).slice(0, 3).map(cardHTML).join('');
    }
    paint();
  }

  /* ---------- year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
