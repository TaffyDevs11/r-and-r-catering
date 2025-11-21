 // Update copyright year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile nav toggle
    (function(){
      const toggle = document.getElementById('navToggle');
      const mobileNav = document.getElementById('mobileNav');
      if(!toggle || !mobileNav) return;

      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        mobileNav.hidden = open;
        toggle.title = open ? 'Open menu' : 'Close menu';
      });
    })();

    // Smooth scrolling for internal links
    (function(){
      const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
      links.forEach(link => {
        link.addEventListener('click', (e) => {
          const targetId = link.getAttribute('href').slice(1);
          const node = document.getElementById(targetId);
          if(node){
            e.preventDefault();
            // Close mobile nav if open
            const mobileNav = document.getElementById('mobileNav');
            const navToggle = document.getElementById('navToggle');
            if(mobileNav && !mobileNav.hidden){
              mobileNav.hidden = true;
              if(navToggle) navToggle.setAttribute('aria-expanded','false');
            }
            node.scrollIntoView({behavior:'smooth', block:'start'});
            // Update URL without jumping
            history.replaceState(null, '', '#' + targetId);
          }
        });
      });
    })();

    // Simple testimonials slider (vanilla JS)
    (function(){
      const track = document.getElementById('testTrack');
      const prev = document.getElementById('prevTest');
      const next = document.getElementById('nextTest');
      if(!track || !prev || !next) return;

      const items = Array.from(track.children);
      let index = 0;

      function update(){
        const width = items[0].getBoundingClientRect().width + 16; // include gap
        track.style.transform = `translateX(-${index * width}px)`;
        // disable buttons if edges
        prev.disabled = index <= 0;
        next.disabled = index >= items.length - 1;
      }

      prev.addEventListener('click', () => { index = Math.max(0, index - 1); update(); });
      next.addEventListener('click', () => { index = Math.min(items.length - 1, index + 1); update(); });

      // Make it responsive to resizes (recalculate translate)
      window.addEventListener('resize', update);
      // Initialize
      update();
    })();

    // Reservation form placeholder handler (prevents full submit)
    (function(){
      const form = document.getElementById('reservation');
      if(!form) return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        // This is a frontend placeholder. Replace with AJAX call or server endpoint.
        alert('Reservation requested. Wire this form to your backend or booking provider.');
        form.reset();
      });
    })();

    // Small accessibility helper: focus first link of main nav on "Hours" dialog trigger
    (function(){
      const hoursBtn = document.getElementById('open-hours');
      if(!hoursBtn) return;
      hoursBtn.addEventListener('click', () => {
        // This is a placeholder: if you have a dialog, open it here. For now show working hours.
        alert('Hours\n\nMon–Sun: 10:00 — 22:00\n\n(Replace this alert with a styled dialog or panel.)');
      });
    })();
