(function () {
  var dict = window.__GHCN_DICT__ || {};
  var entries = Object.keys(dict);
  var count = entries.length;
  var badge = document.getElementById('dict-badge');
  var countLabel = document.getElementById('dict-count');
  badge.textContent = count.toLocaleString() + ' 条词条';
  countLabel.textContent = '内置 ' + count.toLocaleString() + ' 条官方简体中文词条';

  var toast = document.getElementById('toast');
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function copy(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(msg); }, function () { fallbackCopy(text, msg); });
    } else fallbackCopy(text, msg);
  }
  function fallbackCopy(text, msg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) { showToast('复制失败，请手动复制'); }
    document.body.removeChild(ta);
  }

  // 书签拖拽与复制
  var bml = window.__GHCN_BOOKMARKLET__ || '';
  var drag = document.getElementById('drag-bookmark');
  if (bml) drag.setAttribute('href', bml);
  drag.addEventListener('click', function (e) {
    e.preventDefault();
    showToast('请把蓝色按钮拖到书签栏，再打开 github.com 点击使用');
  });
  drag.addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text/uri-list', bml);
    e.dataTransfer.setData('text/plain', bml);
  });
  document.getElementById('copy-bookmark').addEventListener('click', function () {
    copy(bml, '书签代码已复制：新建书签，粘贴到网址栏即可');
  });

  // 界面预览切换
  var toggle = document.getElementById('preview-toggle');
  var zh = false;
  toggle.addEventListener('click', function () {
    zh = !zh;
    document.querySelectorAll('#preview-menu [data-en], .fake-body [data-en]').forEach(function (el) {
      el.textContent = zh ? el.getAttribute('data-zh') : el.getAttribute('data-en');
    });
    toggle.textContent = zh ? '切换英文' : '切换中文';
  });

  // 词典搜索
  var input = document.getElementById('dict-search');
  var results = document.getElementById('dict-results');
  function render(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) {
      results.innerHTML = '<div class="empty">输入英文或中文开始查询，例如 Pull requests、Issues、通知</div>';
      return;
    }
    var hits = [];
    for (var i = 0; i < entries.length; i++) {
      var k = entries[i];
      if (k.toLowerCase().indexOf(q) !== -1 || dict[k].toLowerCase().indexOf(q) !== -1) {
        hits.push([k, dict[k]]);
        if (hits.length >= 40) break;
      }
    }
    if (!hits.length) {
      results.innerHTML = '<div class="empty">未找到匹配词条</div>';
      return;
    }
    var html = '';
    for (var j = 0; j < hits.length; j++) {
      var en = hits[j][0].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
      var zhText = hits[j][1].replace(/&/g, '&amp;').replace(/</g, '&lt;');
      html += '<div class="result" data-zh="' + zhText.replace(/"/g, '&quot;') + '"><span class="en">' + en + '</span><span class="zh">' + zhText + '</span></div>';
    }
    results.innerHTML = html;
  }
  input.addEventListener('input', function () { render(input.value); });
  results.addEventListener('click', function (e) {
    var item = e.target.closest('.result');
    if (!item) return;
    var node = document.createElement('div');
    node.innerHTML = item.getAttribute('data-zh');
    copy(node.textContent || item.getAttribute('data-zh'), '已复制译文');
  });
  render('');

  // PWA 安装
  var installBtn = document.getElementById('install-btn');
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    installBtn.hidden = false;
  });
  installBtn.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; installBtn.hidden = true; });
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
