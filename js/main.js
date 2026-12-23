(function () {
  'use strict';
  var toast = document.querySelector('.toast');
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(say.t);
    say.t = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }
  var share = document.querySelector('[data-share]');
  if (share) share.addEventListener('click', function () {
    var data = { title: 'עו״ד בני חדד', text: 'כרטיס הביקור הדיגיטלי של עו״ד ונוטריון בני חדד', url: location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { say('הקישור הועתק'); }, function () { say(location.href); });
    else say(location.href);
  });
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
