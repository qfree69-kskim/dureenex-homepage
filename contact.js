// mailto 링크를 누르면 메일 앱이 없는 PC에서도 보낼 수 있도록 선택 창을 띄운다.
(function () {
  var css = '' +
    '#mailDialog{font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;border:0;padding:0;border-radius:12px;width:min(420px,92vw);box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '#mailDialog::backdrop{background:rgba(10,14,20,.6)}' +
    '#mailDialog .md-head{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #E3E7EC}' +
    '#mailDialog h3{margin:0;font-size:17px;color:#1A222C}' +
    '#mailDialog .md-x{font:inherit;font-size:22px;line-height:1;border:0;background:transparent;cursor:pointer;color:#4A525C;padding:4px 8px}' +
    '#mailDialog .md-body{padding:16px 20px 20px;display:flex;flex-direction:column;gap:10px}' +
    '#mailDialog .md-addr{display:flex;gap:8px;align-items:center;padding:10px 12px;background:#F3F5F7;border-radius:8px;font-size:15px;color:#161B22}' +
    '#mailDialog .md-addr span{flex:1;word-break:break-all}' +
    '#mailDialog .md-btn{font:inherit;display:flex;align-items:center;justify-content:center;height:44px;border-radius:6px;border:1px solid #C9D0D8;background:#FFFFFF;color:#161B22;text-decoration:none;font-size:15px;font-weight:600;cursor:pointer}' +
    '#mailDialog .md-btn.primary{background:#121C28;border-color:#121C28;color:#FFFFFF}' +
    '#mailDialog .md-copy{font:inherit;font-size:13px;border:1px solid #C9D0D8;background:#FFFFFF;border-radius:6px;padding:6px 10px;cursor:pointer}' +
    '#mailDialog .md-note{margin:0;font-size:13px;color:#6B7480}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var d = document.createElement('dialog');
  d.id = 'mailDialog';
  d.setAttribute('aria-labelledby', 'mdTitle');
  d.innerHTML =
    '<div class="md-head"><h3 id="mdTitle">이메일 문의</h3><button type="button" class="md-x" aria-label="닫기">×</button></div>' +
    '<div class="md-body">' +
    '<div class="md-addr"><span id="mdAddr"></span><button type="button" class="md-copy">주소 복사</button></div>' +
    '<a class="md-btn primary" id="mdGmail" target="_blank" rel="noopener">Gmail로 쓰기</a>' +
    '<a class="md-btn" id="mdOutlook" target="_blank" rel="noopener">Outlook으로 쓰기</a>' +
    '<a class="md-btn" id="mdApp">PC 메일 프로그램으로 열기</a>' +
    '<p class="md-note">사용하시는 메일에서 위 주소로 보내 주셔도 됩니다.</p>' +
    '</div>';
  document.body.appendChild(d);

  var addrEl = d.querySelector('#mdAddr');
  var copyBtn = d.querySelector('.md-copy');

  function open(href) {
    var raw = href.replace(/^mailto:/i, '');
    var to = raw.split('?')[0];
    var subject = '';
    var q = raw.split('?')[1];
    if (q) {
      q.split('&').forEach(function (p) {
        var kv = p.split('=');
        if (kv[0].toLowerCase() === 'subject') subject = decodeURIComponent(kv[1] || '');
      });
    }
    var s = encodeURIComponent(subject);
    addrEl.textContent = to;
    copyBtn.textContent = '주소 복사';
    d.querySelector('#mdGmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + (s ? '&su=' + s : '');
    d.querySelector('#mdOutlook').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(to) + (s ? '&subject=' + s : '');
    d.querySelector('#mdApp').href = href;
    d.showModal();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || d.contains(a)) return;
    e.preventDefault();
    open(a.getAttribute('href'));
  });

  copyBtn.addEventListener('click', function () {
    var t = addrEl.textContent;
    var done = function () { copyBtn.textContent = '복사됨'; };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(t).then(done, function () {});
    }
  });
  d.querySelector('.md-x').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.querySelectorAll('.md-btn').forEach(function (b) {
    b.addEventListener('click', function () { setTimeout(function () { d.close(); }, 100); });
  });
})();
