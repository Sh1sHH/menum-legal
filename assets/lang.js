// TR/EN geçişi: ?lang=en veya localStorage tercihi; varsayılan TR.
(function () {
  var buttons = document.querySelectorAll('.langs button');
  function setLang(lang) {
    document.querySelectorAll('[data-lang-section]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang-section') !== lang;
    });
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.lang = lang;
    try { localStorage.setItem('menum-lang', lang); } catch (e) {}
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });
  var param = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('menum-lang'); } catch (e) {}
  setLang(param === 'en' || (!param && saved === 'en') ? 'en' : 'tr');
})();
