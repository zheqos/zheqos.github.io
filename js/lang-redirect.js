(function () {
  var path = location.pathname;

  if (/^\/ru(\/|$)/.test(path)) {
    var rest = path.slice(3) || '/';
    location.replace(rest + location.search + location.hash);
    return;
  }

  var match = document.cookie.match(/(?:^|;\s*)lang=([^;]*)/);
  var langCookie = match && decodeURIComponent(match[1]);
  if (langCookie !== 'ru' && langCookie !== 'en') return;

  var isEn = /^\/en(\/|$)/.test(path);
  if (langCookie === 'en' && !isEn) {
    var target = '/en' + (path === '/' ? '/' : path);
    location.replace(target + location.search + location.hash);
  } else if (langCookie === 'ru' && isEn) {
    var ruPath = path.replace(/^\/en(\/|$)/, '/');
    location.replace(ruPath + location.search + location.hash);
  }
})();
