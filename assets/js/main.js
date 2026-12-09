
   
    /* Nav form: if Bootstrap's JS didn't load, still make the hamburger work */
    
    (function () {
      var btn = document.querySelector('.navbar-toggler');
      var menu = document.getElementById('mainMenu');
      if (!btn || !menu || window.bootstrap) return;
      btn.removeAttribute('data-bs-toggle');
      btn.addEventListener('click', function (e) {
        var open = menu.classList.toggle('show');
        btn.setAttribute('aria-expanded', open);
      });
    })();

  
    /* Contact form: validate, then send without leaving the page */
    (function () {
      var form = document.getElementById('contactForm');
      var status = document.getElementById('formStatus');
      if (!form) return;
      form.addEventListener('submit', function () {
        if (!form.checkValidity()) {
          e.preventDefault();
          form.classList.add('was-validated');
          return;
        }
        if (form.action.indexOf('YOUR_FORM_ID') !== -1) {   // not connected yet
          e.preventDefault();
          status.textContent = 'Form is not connected yet. Add your form service URL in the form action.';
          return;
        }
        e.preventDefault();
        status.textContent = 'Sending...';
        fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error();
            form.reset();
            form.classList.remove('was-validated');
            status.textContent = 'Thank you! Your message has been sent.';
          })
          .catch(function () { status.textContent = 'Sorry, something went wrong. Please try again.'; });
      });
    })();
    
    /* Accept cookies for better experience signup: validate the user acceptance, then send without leaving the page */

   (function () {
  var NAME = "cookie_consent";
  var banner = document.getElementById("cookieBanner");
  if (!banner) return;

  function getCookie(name) {
    var match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function setCookie(name, value, days) {
    var maxAge = days * 24 * 60 * 60;
    document.cookie = name + "=" + encodeURIComponent(value) +
      "; max-age=" + maxAge + "; path=/; SameSite=Lax" +
      (location.protocol === "https:" ? "; Secure" : "");
  }

  function choose(value, days) {
    setCookie(NAME, value, days);
    banner.hidden = true;
    if (value === "accepted") enableOptionalCookies();
  }

  // Put analytics, tracking, etc. in here so it only runs after consent
  function enableOptionalCookies() {
    // e.g. load Google Analytics here
  }

  var saved = getCookie(NAME);
  if (saved === null) {
    banner.hidden = false;             // first visit: show the banner
  } else if (saved === "accepted") {
    enableOptionalCookies();
  }

  document.getElementById("cookieAccept").addEventListener("click", function () {
    choose("accepted", 365);
  });
  document.getElementById("cookieDecline").addEventListener("click", function () {
    choose("declined", 30);            // ask again after 30 days
  });
})();
 
    /* Newsletter signup: validate the email, then send without leaving the page */
    (function () {
      var form = document.getElementById('newsletterForm');
      var status = document.getElementById('newsletterStatus');
      if (!form) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.elements.email;
        if (!input.checkValidity()) { status.textContent = 'Please enter a valid email address.'; input.focus(); return; }
        if (form.action.indexOf('YOUR_NEWSLETTER_ID') !== -1) { status.textContent = 'Please try again later. Thank you'; return; }
        status.textContent = 'Subscribing...';
        fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(); form.reset(); status.textContent = 'Thank you for subscribing!'; })
          .catch(function () { status.textContent = 'Sorry, something went wrong. Please try again.'; });
      });
    })();

    