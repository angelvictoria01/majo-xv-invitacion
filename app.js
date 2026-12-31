(function () {
  "use strict";

  var LEVEL = 0.72;
  var track = document.getElementById("track");
  var veil = document.getElementById("veil");
  var announce = document.getElementById("announce");
  var p1 = document.getElementById("p1");
  var p2 = document.getElementById("p2");
  var sound = document.getElementById("sound");
  var started = false;
  var raf = null;

  /* ---------- música ---------- */

  function fadeTo(target, ms, done) {
    if (!track) return;
    if (raf) cancelAnimationFrame(raf);
    var from = track.volume;
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / ms);
      track.volume = Math.max(0, Math.min(1, from + (target - from) * t));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        raf = null;
        if (done) done();
      }
    }
    raf = requestAnimationFrame(step);
  }

  function setSoundFace(on) {
    if (!sound) return;
    sound.hidden = false;
    sound.setAttribute("data-on", on ? "true" : "false");
    sound.setAttribute("aria-pressed", on ? "true" : "false");
    sound.setAttribute("aria-label", on ? "Pausar la música" : "Reanudar la música");
  }

  function startMusic() {
    if (!track) return;
    track.volume = 0;
    try {
      track.currentTime = 0;
    } catch (e) {
      /* el archivo ya empieza en el punto elegido */
    }
    started = true;
    setSoundFace(true);
    var played = track.play();
    if (played && played.then) {
      played
        .then(function () {
          fadeTo(LEVEL, 1800);
        })
        .catch(function () {
          started = false;
          if (sound) sound.hidden = true;
        });
    } else {
      fadeTo(LEVEL, 1800);
    }
  }

  function toggleMusic() {
    if (!track) return;
    if (track.paused) {
      var played = track.play();
      if (played && played.then) {
        played.then(function () {
          fadeTo(LEVEL, 700);
        }).catch(function () {});
      }
      setSoundFace(true);
      if (announce) announce.textContent = "Música activada.";
    } else {
      setSoundFace(false);
      fadeTo(0, 320, function () {
        track.pause();
      });
      if (announce) announce.textContent = "Música en pausa.";
    }
  }

  /* ---------- pantallas ---------- */

  function activate(which) {
    var show = which === 2 ? p2 : p1;
    var hide = which === 2 ? p1 : p2;
    if (!show || !hide) return;
    hide.hidden = true;
    hide.classList.remove("is-active");
    show.hidden = false;
    show.classList.remove("is-active");
    void show.offsetWidth; /* reinicia las animaciones de entrada */
    show.classList.add("is-active");
    var heading = show.querySelector(".p1-title, .p2-majo");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  function sweep() {
    if (!veil) return;
    veil.setAttribute("data-on", "true");
    setTimeout(function () {
      veil.setAttribute("data-on", "false");
    }, 860);
  }

  var enter = document.getElementById("enter");
  if (enter) {
    enter.addEventListener("click", function () {
      if (!started) {
        startMusic();
      } else if (track && track.paused) {
        var played = track.play();
        if (played && played.then) {
          played.then(function () {
            fadeTo(LEVEL, 900);
          }).catch(function () {});
        }
        setSoundFace(true);
      }
      sweep();
      setTimeout(function () {
        activate(2);
        if (announce) {
          announce.textContent = "Segunda pantalla. Majo Victoria Villegas, mis XV años, 25 de junio de 2027.";
        }
      }, 400);
      try {
        history.replaceState(null, "", "#majo");
      } catch (e) {
        /* ignore */
      }
    });
  }

  var back = document.getElementById("back");
  if (back) {
    back.addEventListener("click", function () {
      activate(1);
      if (announce) announce.textContent = "Portada de la invitación.";
      try {
        history.replaceState(null, "", "#portada");
      } catch (e) {
        /* ignore */
      }
    });
  }

  if (sound) sound.addEventListener("click", toggleMusic);

  /* ---------- calendario ---------- */

  function ics() {
    var stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "CALSCALE:GREGORIAN",
      "PRODID:-//Majo Victoria Villegas//XV//ES",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:majo-xv-2027-06-25@invitacion",
      "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:20270625",
      "DTEND;VALUE=DATE:20270626",
      "SUMMARY:Mis XV años — Majo Victoria Villegas",
      "LOCATION:Zapopan\\, Jalisco",
      "DESCRIPTION:Invitación formal próximamente.",
      "TRANSP:OPAQUE",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
  }

  var calendar = document.getElementById("calendar");
  if (calendar) {
    calendar.addEventListener("click", function () {
      try {
        var blob = new Blob([ics()], { type: "text/calendar;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "Mis-XV-Majo-Victoria-Villegas.ics";
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 4000);
        if (announce) announce.textContent = "El archivo para tu calendario se está descargando.";
      } catch (e) {
        window.location.href = "/calendario.ics";
      }
    });
  }

  if (location.hash === "#majo") activate(2);
})();
