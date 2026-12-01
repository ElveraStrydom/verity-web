/* Verity website — App Store links, Android email list + nav. No dependencies, progressive-enhancement. */
(function () {
  "use strict";

  // --- Config: where the waitlist posts. ----------------------------------
  // Cloudflare Worker (Resend): stores in KV + sends branded confirmation from
  // hello@veritywomen.com. Team notify also goes to hello@ (Email Routing → Gmail).
  var WAITLIST_ENDPOINT = "https://waitlist.veritywomen.com/signup";
  var FALLBACK_EMAIL = "hello@veritywomen.com";

  // --- Year in footer -----------------------------------------------------
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  // --- Mobile nav toggle --------------------------------------------------
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Waitlist forms -----------------------------------------------------
  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }


  // --- GA helpers (no PII / no email) --------------------------------------
  function trackWaitlist(formId, status) {
    try {
      if (typeof gtag !== "function") return;
      gtag("event", "generate_lead", {
        form_id: formId,
        lead_source: "website_waitlist",
        lead_status: status // "new" | "already" | "saved_no_email"
      });
    } catch (e) { /* ignore */ }
  }

  function trackCtaClick(ctaId, ctaText, ctaLocation) {
    try {
      if (typeof gtag !== "function") return;
      gtag("event", "cta_click", {
        cta_id: ctaId,
        cta_text: ctaText,
        cta_location: ctaLocation
      });
    } catch (e) { /* ignore */ }
  }

  function shortCtaText(el) {
    var t = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    if (t.length > 40) t = t.slice(0, 37) + "...";
    return t || "cta";
  }

  function ctaLocationFor(el) {
    if (el.closest("header") || el.closest(".site-header") || el.closest("nav")) return "header";
    if (el.closest(".hero") || el.closest("#hero")) return "hero";
    if (el.closest(".cta-band") || el.closest("#waitlist")) return "footer_cta";
    if (el.closest("#faq")) return "faq";
    if (el.closest("footer") || el.closest(".site-footer")) return "footer";
    if (el.hasAttribute("data-waitlist") || el.closest("[data-waitlist]")) return "store_badge";
    return "page";
  }

  function wireForm(formId, inputId, msgId) {
    var form = document.getElementById(formId);
    if (!form) return;
    var input = document.getElementById(inputId);
    var msg = document.getElementById(msgId);
    var defaultBtnLabel = "Email me";

    function say(text, state) {
      if (!msg) return;
      msg.textContent = text;
      msg.setAttribute("data-state", state || "");
      // Scroll status into view so it isn't missed below the fold / keyboard
      try {
        msg.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (e) { /* ignore */ }
    }

    function setButton(btn, label, disabled) {
      if (!btn) return;
      btn.textContent = label;
      btn.disabled = !!disabled;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (input.value || "").trim();

      if (!isEmail(email)) {
        say("Please enter a valid email address.", "err");
        input.focus();
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      setButton(btn, "Adding you…", true);
      say("Adding you to the list…", "pending");

      if (!WAITLIST_ENDPOINT) {
        say("Almost there — your email app will open to confirm. Thank you!", "ok");
        window.location.href =
          "mailto:" + FALLBACK_EMAIL +
          "?subject=" + encodeURIComponent("Join the Verity waitlist") +
          "&body=" + encodeURIComponent("Please add me to the Verity waitlist: " + email);
        setButton(btn, defaultBtnLabel, false);
        return;
      }

      fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({ email: email, source: "website" })
      })
        .then(function (r) {
          return r.json().then(function (data) {
            if (!r.ok) throw new Error((data && data.error) || "bad status " + r.status);
            return data;
          });
        })
        .then(function (data) {
          if (data && data.already) {
            say(
              "You're already on the list. We'll email you when Verity is on Google Play.",
              "ok"
            );
            setButton(btn, "Already on the list", false);
            trackWaitlist(formId, "already");
          } else if (data && data.confirmationFailed) {
            say(
              "You're on the list — we saved your email. The confirmation email may be delayed; check spam or write to " +
                FALLBACK_EMAIL +
                " if you need a hand.",
              "ok"
            );
            setButton(btn, "You're on the list ✓", false);
            trackWaitlist(formId, "saved_no_email");
          } else {
            say(
              "You're on the list. Check your inbox for a note from hello@veritywomen.com (and spam, just in case).",
              "ok"
            );
            setButton(btn, "You're on the list ✓", false);
            trackWaitlist(formId, "new");
          }
          // Keep the email in the field so she can see what was captured
          input.value = email;
          input.readOnly = true;
        })
        .catch(function () {
          say(
            "Something went wrong. Please email " + FALLBACK_EMAIL + " and we'll add you.",
            "err"
          );
          setButton(btn, defaultBtnLabel, false);
          input.readOnly = false;
        });
    });
  }

  // Since launch day (Verity on Google Play) the page has no waitlist forms.
  // wireForm() returns early when its form is missing, so these calls are
  // safe no-ops; kept so a form can come back without new code.
  wireForm("waitlistTop", "emailTop", "msgTop");
  wireForm("waitlistBottom", "emailBottom", "msgBottom");


  // --- CTA click tracking (anchors / badges; form submit → generate_lead) --
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest
      ? e.target.closest('a[href*="apps.apple.com"], a[href*="play.google.com"], a[href="#waitlist"], a[href="#waitlistTop"], [data-waitlist], a.btn-primary, a.store-badge, a.store-badge-apple, a[data-social]')
      : null;
    if (!el) return;
    if (el.closest && el.closest("form")) return;
    if (el.tagName === "BUTTON") return;

    var href = el.getAttribute("href") || "";
    var ctaId;
    // Every App Store link (hero/band badges, FAQ link) is cta_id "app_store";
    // cta_location tells them apart. The nav "Get the app" link goes to the
    // Get Verity band (#waitlist), so it is counted as "waitlist_anchor".
    if (href.indexOf("apps.apple.com") !== -1 ||
        (el.classList && el.classList.contains("store-badge-apple"))) {
      ctaId = "app_store";
    } else if (href.indexOf("play.google.com") !== -1 ||
        (el.classList && el.classList.contains("store-badge-play"))) {
      // Every Google Play link (hero/band badges, FAQ link) is cta_id "google_play".
      ctaId = "google_play";
    } else if (el.hasAttribute("data-waitlist") || el.closest("[data-waitlist]")) {
      ctaId = "store_badge";
    } else if (href === "#waitlist") {
      ctaId = "waitlist_anchor";
    } else if (href === "#waitlistTop") {
      ctaId = "waitlist_top_anchor";
    } else if (el.hasAttribute("data-social")) {
      // Footer social links: cta_id "social_facebook" / "_instagram" / "_linkedin" / "_x" / "_youtube"
      ctaId = "social_" + el.getAttribute("data-social");
    } else if (el.classList && el.classList.contains("btn-primary")) {
      ctaId = "primary_cta";
    } else {
      ctaId = "cta";
    }
    trackCtaClick(ctaId, shortCtaText(el), ctaLocationFor(el));
  });


  // --- Any [data-waitlist] link → focus the Android email field ------------
  // No element on the page carries data-waitlist, and since launch day there
  // is no email field (emailTop), so this loop finds nothing and is a no-op.
  // Kept so a future link can opt in with data-waitlist if a form comes back.
  var badges = document.querySelectorAll("[data-waitlist]");
  var emailTop = document.getElementById("emailTop");
  Array.prototype.forEach.call(badges, function (badge) {
    badge.addEventListener("click", function (e) {
      if (!emailTop) return; // fall back to the anchor jump
      e.preventDefault();
      emailTop.scrollIntoView({ behavior: "smooth", block: "center" });
      emailTop.focus({ preventScroll: true });
      emailTop.classList.add("field--pulse");
      setTimeout(function () { emailTop.classList.remove("field--pulse"); }, 1200);
    });
  });
})();
