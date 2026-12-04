/* Clinician review hub — welcome-page progress line and the sign-up form.
   No dependencies, no analytics, no cookies, no storage. Added 2026-12-04.
   The API base comes from one place on each page: the data-api-base attribute. */
(function () {
  "use strict";

  var TIMEOUT_MS = 15000;

  function apiBaseOf(el) {
    var base = (el && el.getAttribute("data-api-base")) || "";
    return base.replace(/\/+$/, "");
  }

  function fetchWithTimeout(url, options) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = null;
    if (ctrl) {
      options.signal = ctrl.signal;
      timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS);
    }
    return fetch(url, options).then(
      function (r) { if (timer) clearTimeout(timer); return r; },
      function (e) { if (timer) clearTimeout(timer); throw e; }
    );
  }

  function isCount(n) {
    return typeof n === "number" && isFinite(n) && n >= 0 && Math.floor(n) === n;
  }

  // --- Welcome page: "N of 250 answers reviewed so far" ---------------------
  // Asked for ONLY when the page root says data-progress="on" (it is "off" until the route is
  // live). Shown ONLY from a well-formed answer. Loading, any failure or a malformed answer
  // leave the line hidden: never a made-up or zero-by-default number.
  var progress = document.getElementById("hub-progress");
  var progressRoot = document.querySelector("[data-progress]");
  if (progress && progressRoot && progressRoot.getAttribute("data-progress") === "on" && typeof fetch === "function") {
    fetchWithTimeout(apiBaseOf(progressRoot) + "/clinicians/public/progress", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "omit"
    })
      .then(function (r) {
        if (!r.ok) throw new Error("status " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return;
        var total = data.total;
        var reviewed = data.reviewed;
        if (!isCount(total) || !isCount(reviewed) || total === 0 || reviewed > total) return;
        progress.textContent = reviewed + " of " + total + " answers reviewed so far";
        progress.hidden = false;
      })
      .catch(function () { /* stay hidden; nothing to show the visitor */ });
  }

  // --- Sign-up form ---------------------------------------------------------
  var form = document.getElementById("hub-signup");
  if (!form) return;

  var consent = document.getElementById("hub-consent");
  var summary = document.getElementById("hub-summary");
  var status = document.getElementById("hub-status");
  var submit = document.getElementById("hub-submit");
  var otherWrap = document.getElementById("profession-other-wrap");
  var otherInput = document.getElementById("profession-other");
  var submitLabel = submit.textContent;
  // The button ships disabled so nothing can post with scripts off; this script is what enables it.
  submit.disabled = false;
  var sending = false;

  function consentVersion() {
    return consent ? (consent.getAttribute("data-consent-version") || "").trim() : "";
  }
  function isClosed() {
    var v = consentVersion();
    return !v || v === "draft";
  }

  // The "Sign-up isn't open yet" line at the top shows only while the version is "draft"
  // (or missing). It is in the HTML so it also shows if this script fails to load.
  var closedNote = document.getElementById("hub-closed");
  if (closedNote) closedNote.hidden = !isClosed();

  var MSG = {
    name: "Add your full name so we know who is reviewing.",
    emailMissing: "Add your email so we can contact you.",
    emailInvalid: "Check your email address. It should look like name@example.com.",
    profession: "Choose your profession.",
    professionOther: "Add your profession so we know what you do.",
    registerCountry: "Choose the country where you are registered.",
    registerNumber: "Add your registration number so we can check it.",
    creditChoice: "Choose how you would like to be credited.",
    noConflicts: "You can take part only if this is true for you.",
    draft: "Sign-up isn't open yet, so nothing was sent. Your answers are still here.",
    failed: "We couldn't send this just now. Nothing you typed is lost. Please try again in a moment."
  };

  function radioValue(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  function syncOther() {
    var isOther = radioValue("profession") === "other";
    otherWrap.hidden = !isOther;
    if (!isOther) setError("professionOther", "");
  }
  Array.prototype.forEach.call(form.querySelectorAll('input[name="profession"]'), function (r) {
    r.addEventListener("change", syncOther);
  });
  syncOther();

  // Each check: the field wrapper, the element that takes focus, the element(s) marked invalid.
  function fieldParts(key) {
    var wrap = form.querySelector('[data-field="' + key + '"]');
    var err = document.getElementById("err-" + key);
    var controls = wrap ? wrap.querySelectorAll("input, select") : [];
    return { wrap: wrap, err: err, controls: controls };
  }

  function setError(key, text) {
    var p = fieldParts(key);
    if (!p.wrap) return;
    p.err.textContent = text || "";
    if (text) p.wrap.setAttribute("data-invalid", "");
    else p.wrap.removeAttribute("data-invalid");
    Array.prototype.forEach.call(p.controls, function (c) {
      if (text) c.setAttribute("aria-invalid", "true");
      else c.removeAttribute("aria-invalid");
    });
  }

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function readValues() {
    return {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      profession: radioValue("profession"),
      professionOther: otherInput.value.trim(),
      registerCountry: form.elements.registerCountry.value,
      registerNumber: form.elements.registerNumber.value.trim(),
      creditChoice: radioValue("creditChoice"),
      noConflicts: form.elements.noConflicts.checked,
      heardFrom: radioValue("heardFrom")
    };
  }

  // Returns [ {key, msg} ] in page order.
  function check(v) {
    var problems = [];
    if (!v.name) problems.push({ key: "name", msg: MSG.name });
    if (!v.email) problems.push({ key: "email", msg: MSG.emailMissing });
    else if (!isEmail(v.email)) problems.push({ key: "email", msg: MSG.emailInvalid });
    if (!v.profession) problems.push({ key: "profession", msg: MSG.profession });
    else if (v.profession === "other" && !v.professionOther) problems.push({ key: "professionOther", msg: MSG.professionOther });
    if (!v.registerCountry) problems.push({ key: "registerCountry", msg: MSG.registerCountry });
    if (!v.registerNumber) problems.push({ key: "registerNumber", msg: MSG.registerNumber });
    if (!v.creditChoice) problems.push({ key: "creditChoice", msg: MSG.creditChoice });
    if (!v.noConflicts) problems.push({ key: "noConflicts", msg: MSG.noConflicts });
    // heardFrom is optional (Elvera, 4 Dec 2026): never checked here.
    return problems;
  }

  var ALL_KEYS = ["name", "email", "profession", "professionOther", "registerCountry",
    "registerNumber", "creditChoice", "noConflicts"];

  function focusTarget(key) {
    var p = fieldParts(key);
    if (!p.controls.length) return null;
    // For a radio group, focus the chosen option or the first one.
    var checked = p.wrap.querySelector("input:checked");
    return checked || p.controls[0];
  }

  // Focus goes to the summary (not the first field): a keyboard or screen-reader user hears how
  // many answers need a look, and each item is a link that jumps to its field. The scroll is
  // done by hand with behavior "auto", because the site's smooth scrolling fights focus().
  function jumpTo(el) {
    el.scrollIntoView({ block: "center", behavior: "auto" });
    el.focus({ preventScroll: true });
  }

  function showSummary(problems) {
    summary.textContent = "";
    var title = document.createElement("p");
    title.className = "hub-summary-title";
    title.textContent = problems.length === 1
      ? "One answer needs a look:"
      : problems.length + " answers need a look:";
    var list = document.createElement("ul");
    problems.forEach(function (p) {
      var target = focusTarget(p.key);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + (target && target.id ? target.id : "hub-signup");
      a.textContent = p.msg;
      a.addEventListener("click", function (e) {
        var t = focusTarget(p.key);
        if (!t) return;
        e.preventDefault();
        jumpTo(t);
      });
      li.appendChild(a);
      list.appendChild(li);
    });
    summary.appendChild(title);
    summary.appendChild(list);
    summary.hidden = false;
    summary.scrollIntoView({ block: "start", behavior: "auto" });
    summary.focus({ preventScroll: true });
  }

  function say(text, state) {
    status.textContent = text || "";
    if (state) status.setAttribute("data-state", state);
    else status.removeAttribute("data-state");
  }

  function setSending(on) {
    sending = on;
    submit.disabled = on;
    submit.setAttribute("aria-disabled", on ? "true" : "false");
    submit.textContent = on ? "Sending…" : submitLabel;
  }

  function showThanks() {
    // No live role here: focus moves to the heading, and that alone is announced (once).
    var done = document.createElement("div");
    done.className = "hub-done";
    var h = document.createElement("h2");
    h.id = "hub-done-title";
    h.tabIndex = -1;
    h.textContent = "Thank you.";
    var p = document.createElement("p");
    p.textContent = "We'll email you when the board opens.";
    done.appendChild(h);
    done.appendChild(p);
    form.parentNode.replaceChild(done, form);
    var intro = document.getElementById("hub-intro");
    if (intro) intro.hidden = true;
    h.focus();
  }

  // Clear a field's message as soon as it is fixed, so stale errors never linger.
  form.addEventListener("input", function (e) { clearFor(e.target); });
  form.addEventListener("change", function (e) { clearFor(e.target); });
  function clearFor(target) {
    var wrap = target && target.closest ? target.closest("[data-field]") : null;
    if (!wrap || !wrap.hasAttribute("data-invalid")) return;
    var key = wrap.getAttribute("data-field");
    var v = readValues();
    var still = check(v).some(function (p) { return p.key === key; });
    if (!still) setError(key, "");
    if (key === "profession" && v.profession !== "other") setError("professionOther", "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;

    say("", null);
    var v = readValues();
    var problems = check(v);
    ALL_KEYS.forEach(function (k) { setError(k, ""); });

    if (problems.length) {
      problems.forEach(function (p) { setError(p.key, p.msg); });
      showSummary(problems);
      return;
    }
    summary.textContent = "";
    summary.hidden = true;

    // Safety catch: while the consent version is "draft" (or missing), nothing is ever sent.
    // It runs after the checks so the answers can still be checked; the top line already
    // warned that sign-up isn't open.
    if (isClosed()) {
      say(MSG.draft, "draft");
      return;
    }

    var body = {
      name: v.name,
      email: v.email,
      profession: v.profession,
      professionOther: v.profession === "other" ? v.professionOther : "",
      registerNumber: v.registerNumber,
      registerCountry: v.registerCountry,
      creditChoice: v.creditChoice,
      noConflicts: true,
      // Optional: sent as null (never omitted, never "") when not answered, so the server
      // always sees the key and "not answered" has one spelling.
      heardFrom: v.heardFrom || null,
      consentVersion: consentVersion()
    };

    setSending(true);
    fetchWithTimeout(apiBaseOf(form) + "/clinicians/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "omit",
      body: JSON.stringify(body)
    })
      .then(function (r) {
        if (r.status < 200 || r.status > 299) throw new Error("status " + r.status);
        showThanks();
      })
      .catch(function () {
        setSending(false);
        say(MSG.failed, "err");
      });
  });
})();
