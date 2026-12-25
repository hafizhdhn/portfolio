// Jalan sebelum halaman digambar: menentukan apakah motion dan intro boleh main.
(function () {
  var h = document.documentElement;
  var tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pernah = false;
  try {
    if (localStorage.getItem('jeda') === 'ya') h.dataset.jeda = 'ya';
    pernah = sessionStorage.getItem('intro') === 'sudah';
  } catch (e) { /* penyimpanan diblokir: lanjut tanpa mengingat */ }
  if (tenang) return;
  h.dataset.gerak = 'ya';
  if (pernah || h.dataset.jeda || location.hash || !/^\/(en\/?)?$/.test(location.pathname)) return;

  h.dataset.intro = 'main';
  try { sessionStorage.setItem('intro', 'sudah'); } catch (e) { /* tidak apa-apa */ }
  var acara = ['wheel', 'touchmove', 'keydown', 'scroll', 'lewati-intro'];
  function selesai() {
    delete h.dataset.intro;
    acara.forEach(function (a) { removeEventListener(a, selesai); });
  }
  acara.forEach(function (a) { addEventListener(a, selesai, { passive: true }); });
  setTimeout(selesai, 3000);
})();
