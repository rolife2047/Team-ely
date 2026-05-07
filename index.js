
    (function () {
      var bubble   = document.getElementById('chat-bubble');
      if (!bubble) return;
      var panel    = document.getElementById('chat-panel');
      var closeBtn = document.getElementById('chat-close');
      var messages = document.getElementById('chat-messages');
      var input    = document.getElementById('chat-input');
      var sendBtn  = document.getElementById('chat-send');

      function openPanel() {
        panel.classList.add('open');
        bubble.style.display = 'none';
        if (messages.children.length === 0) addMsg('bot', 'Hi! How can I help you with Team Ely cleaning services today?');
        input.focus();
      }

      function closePanel() {
        panel.classList.remove('open');
        bubble.style.display = 'flex';
      }

      bubble.addEventListener('click', openPanel);
      closeBtn.addEventListener('click', closePanel);

      function addMsg(role, text) {
        var div = document.createElement('div');
        div.className = 'chat-msg ' + role;
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
      }

      function send() {
        var text = input.value.trim();
        if (!text) return;
        input.value = '';
        addMsg('user', text);

        var typing = addMsg('bot', '\u2026');
        typing.classList.add('typing');

        function getFallbackReply(userMessage) {
          var text = userMessage.toLowerCase();

          if (text.includes('price') || text.includes('pris') || text.includes('cost')) {
            return 'Prices depend on service type, home size, and city. Use the booking form and Team Ely can provide a quote.';
          }

          if (text.includes('book') || text.includes('booking') || text.includes('boka')) {
            return 'You can use the booking form on the page to choose service, city, property type, and request a booking or consultation.';
          }

          if (text.includes('service') || text.includes('cleaning') || text.includes('städ')) {
            return 'Team Ely offers home cleaning, deep cleaning, move-in cleaning, move-out cleaning, and office cleaning.';
          }

          if (text.includes('contact') || text.includes('email') || text.includes('mail')) {
            return 'You can contact Team Ely through the booking section or by email at teamely@gmail.com.';
          }

          if (text.includes('city') || text.includes('stockholm') || text.includes('gothenburg') || text.includes('malmö')) {
            return 'The booking form currently supports Stockholm, Gothenburg, Malmö, Uppsala, Västerås, Örebro, Helsingborg, and Other.';
          }

          return 'I can help with services, booking, pricing, cities, and contact details for Team Ely. Ask me about cleaning services or how to book.';
        }

        setTimeout(function() {
          var reply = getFallbackReply(text);
          typing.textContent = reply;
          typing.classList.remove('typing');
          messages.scrollTop = messages.scrollHeight;
        }, 600);
      }

      sendBtn.addEventListener('click', send);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') send();
      });
    })();
  


    /* ── Mobile nav ─────────────────────────────────────────────────── */
    (function () {
      var toggle   = document.getElementById('nav-toggle');
      var menu     = document.getElementById('mobile-menu');
      var backdrop = document.getElementById('mobile-backdrop');
      var close    = document.getElementById('mobile-menu-close');
      var links    = document.querySelectorAll('#mobile-nav a');

      function openMenu() {
        menu.classList.add('open');
        backdrop.classList.add('open');
        menu.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }

      function closeMenu() {
        menu.classList.remove('open');
        backdrop.classList.remove('open');
        menu.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }

      toggle.addEventListener('click', openMenu);
      close.addEventListener('click', closeMenu);
      backdrop.addEventListener('click', closeMenu);
      links.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
      });
    })();

    /* ── Cookie banner ──────────────────────────────────────────────── */
    (function () {
      const banner = document.getElementById('cookie-banner')
      const acceptBtn = document.getElementById('cookie-accept')
      const rejectBtn = document.getElementById('cookie-reject')
      const consentKey = 'teamely-cookie-consent'

      function showBanner() {
        banner.style.display = 'block'
      }

      function hideBannerPermanently() {
        banner.style.display = 'none'
        try {
          localStorage.setItem(consentKey, '1')
        } catch (e) {
          // Ignore storage errors and keep banner hidden for this page view.
        }
      }

      let consentSaved = false
      try {
        consentSaved = localStorage.getItem(consentKey) === '1'
      } catch (e) {
        consentSaved = false
      }

      if (!consentSaved) {
        showBanner()
      } else {
        banner.style.display = 'none'
      }

      acceptBtn.addEventListener('click', hideBannerPermanently)
      rejectBtn.addEventListener('click', hideBannerPermanently)
    })()

    /* ── Tilt card ──────────────────────────────────────────────────── */
    ;(function () {
      const wrap = document.getElementById('tilt-wrap')
      const card = document.getElementById('tilt-card')
      if (!wrap || !card) return

      wrap.addEventListener('mousemove', function (e) {
        const rect = wrap.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top)  / rect.height - 0.5
        card.style.transform =
          'perspective(900px) rotateY(' + (x * 18) + 'deg) rotateX(' + (-y * 18) + 'deg) scale(1.02)'
      })
      wrap.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)'
      })
    })()

  