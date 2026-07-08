/* =========================================================
   CONTACT
   Click-to-copy feedback on the email item (mailto still fires
   as the default action; we just add a small toast-like cue).
   ========================================================= */
(function () {
  var emailItem = document.getElementById('contact-email');
  if (!emailItem) return;

  emailItem.addEventListener('click', function () {
    if (!navigator.clipboard) return;
    var email = 'itsmeramraj01@gmail.com';
    navigator.clipboard.writeText(email).then(function () {
      var span = emailItem.querySelector('.contact__item-text span');
      if (!span) return;
      var original = span.textContent;
      span.textContent = 'Copied to clipboard!';
      setTimeout(function () { span.textContent = original; }, 1800);
    }).catch(function () { /* clipboard unavailable — mailto link still works */ });
  });
})();
