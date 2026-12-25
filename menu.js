/* =====================================================
   menu.js — خواندن منو از menu.json و ساخت منوی کشویی
   استفاده در هر صفحه:
     1) <nav class="side-menu" id="sideMenu"> ... </nav>  (خالی)
     2) <script src="/menu.js"></script>
     3) در کد صفحه: Menu.loadAndRender()
   ===================================================== */
(function(){
  "use strict";

  var MENU_JSON_URL = "/menu.json";

  /* ساخت HTML منو از JSON */
  function buildMenuHTML(items){
    var html = '';
    items.forEach(function(item, i){
      if(item.children && item.children.length){
        /* آیتم با زیرمنو */
        html +=
          '<li class="has-submenu">' +
            '<button class="submenu-toggle" type="button" aria-expanded="false">' +
              esc(item.title) +
              ' <span class="arrow">▾</span>' +
            '</button>' +
            '<ul class="submenu">';
        item.children.forEach(function(child){
          html +=
            '<li><a href="' + esc(child.link || '#') + '">' +
              esc(child.title) +
            '</a></li>';
        });
        html +=
            '</ul>' +
          '</li>';
      } else {
        /* آیتم ساده */
        html +=
          '<li><a href="' + esc(item.link || '#') + '">' +
            esc(item.title) +
          '</a></li>';
      }
    });
    return html;
  }

  function esc(s){
    if(s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* بارگذاری و رندر */
  function loadAndRender(callback){
    var listEl = document.getElementById('menuList');
    if(!listEl){
      console.warn('menuList پیدا نشد');
      return;
    }
    listEl.innerHTML = '<li style="padding:.5rem;color:var(--muted)">در حال بارگذاری...</li>';

    fetch(MENU_JSON_URL + '?_=' + Date.now())
      .then(function(res){
        if(!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function(data){
        var items = (data && data.items) ? data.items : [];
        listEl.innerHTML = buildMenuHTML(items);
        bindSubmenus();
        if(typeof callback === 'function') callback();
      })
      .catch(function(err){
        console.error(err);
        listEl.innerHTML = '<li style="padding:.5rem;color:#ef4444">خطا در بارگذاری منو</li>';
      });
  }

  /* اتصال رویداد زیرمنوها */
  function bindSubmenus(){
    var subBtns = document.querySelectorAll('.submenu-toggle');
    subBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var submenu = btn.nextElementSibling;
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        subBtns.forEach(function(other){
          if(other !== btn){
            other.setAttribute('aria-expanded', 'false');
            other.nextElementSibling.classList.remove('open');
          }
        });
        btn.setAttribute('aria-expanded', String(!isOpen));
        submenu.classList.toggle('open', !isOpen);
      });
    });
  }

  window.Menu = {
    loadAndRender: loadAndRender
  };

})();
