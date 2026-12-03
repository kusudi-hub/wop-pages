/* Phone required (Dec 3): nobody joins without a phone number.
   Paid: the card form is locked under a note until a valid phone number is in the Phone box.
   Scholarship: the application won't send without one.
   After payment: the invite only goes out on its own when there's a phone number; otherwise the
   short form shows and asks for it. A number counts once the page's own country picker accepts it
   (it fills the hidden #phone field only for a valid number). */
(function () {
  if (window.__wopPhoneReq) return; window.__wopPhoneReq = true;
  var st = document.createElement('style');
  st.textContent =
    '.alignment-page #secureBox{position:relative}' +
    '.wop-phlock{position:absolute;left:0;right:0;bottom:0;top:44px;z-index:5;display:flex;align-items:center;justify-content:center;padding:18px;border-radius:0 0 14px 14px;background:rgba(21,32,25,.9);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);cursor:pointer;text-align:center}' +
    '.wop-phlock[hidden]{display:none}' +
    '.wop-phlock p{margin:0;max-width:280px;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:15px;line-height:1.45;color:#F7F5F1}' +
    '.wop-phlock b{display:block;font-size:16px;margin-bottom:4px}' +
    '.wop-phreq{color:#E8846B;font-weight:600}' +
    '.wop-phmsg{margin:6px 0 0;font-family:var(--ui,"DM Sans",system-ui,sans-serif);font-size:13px;color:#E8846B}';
  (document.head || document.documentElement).appendChild(st);
  function $(id) { return document.getElementById(id); }
  function has() { var p = $('phone'); return !!(p && p.value && p.value.replace(/\D/g, '').length >= 7); }
  function isFree() { var f = $('payForm'); return !!(f && f.classList.contains('is-free')); }
  function vis() { return $('phoneVisible') || $('phone'); }
  function nudge(msg) {
    var v = vis(); if (!v) return;
    var field = v.closest('.field');
    var m = field && field.querySelector('.wop-phmsg');
    if (field && !m) { m = document.createElement('p'); m.className = 'wop-phmsg'; field.appendChild(m); }
    if (m) m.textContent = msg;
    v.classList.add('al-phone-bad');
    v.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(function () { try { v.focus({ preventScroll: true }); } catch (e) { v.focus(); } }, 350);
  }
  function update() {
    var lab = document.querySelector('#payForm label[for="phoneVisible"], #payForm label[for="phone"]');
    if (lab && !lab.querySelector('.wop-phreq')) lab.insertAdjacentHTML('beforeend', ' <span class="wop-phreq">*</span>');
    var box = $('secureBox'), wc = $('whopCheckout');
    if (box) {
      var lock = box.querySelector('.wop-phlock');
      if (!lock) {
        lock = document.createElement('div'); lock.className = 'wop-phlock';
        lock.innerHTML = '<p><b>Add your phone number above</b>Then your card form unlocks. We text you reminders before every live session.</p>';
        lock.addEventListener('click', function () { nudge('Add your phone number to continue.'); });
        box.appendChild(lock);
      }
      var locked = !has() && !isFree();
      lock.hidden = !locked;
      if (wc) { if (locked) wc.setAttribute('inert', ''); else wc.removeAttribute('inert'); }
    }
    if (has()) { var m = document.querySelector('#payForm .wop-phmsg'); if (m) m.textContent = ''; }
    var ap = $('alPhone');
    if (ap && ap.placeholder !== 'Required, for call reminders') ap.placeholder = 'Required, for call reminders';
  }
  // Scholarship applications need a phone number too
  window.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.id === 'payForm' && isFree() && !has()) {
      e.preventDefault(); e.stopImmediatePropagation();
      nudge('Add your phone number to send your application.');
    }
    if (f && f.id === 'alConfirmForm') {
      var ap = $('alPhone'), d = ap ? ap.value.replace(/\D/g, '') : '';
      if (d.length < 7) {
        e.preventDefault(); e.stopImmediatePropagation();
        var note = $('alNote'); if (note) note.textContent = 'Please add your phone number. We text you reminders before every live session.';
        var box = $('alConfirm'); if (box) box.classList.remove('al-auto');
        if (ap) ap.focus();
      }
    }
  }, true);
  // Fill the after payment phone box from the page's phone field when it's empty
  function fillConfirm() {
    var ap = $('alPhone'), p = $('phone');
    if (ap && !ap.value && p && p.value) ap.value = p.value;
  }
  window.addEventListener('input', function () { setTimeout(update, 0); }, true);
  window.addEventListener('change', function () { setTimeout(update, 0); }, true);
  setInterval(function () { update(); fillConfirm(); }, 700);
  update();
})();
