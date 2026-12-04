/*
 * exercise.js — shared helper for form exercises.
 *
 * Forms marked with the attribute `data-demo` are not sent to a server
 * (this is a static GitHub Pages site). Instead, once the browser's own
 * HTML5 validation has passed, the submitted name/value pairs are printed
 * below the form so the student can see exactly what would be sent.
 * Password values are masked and files are shown by name only.
 */
(function () {
  "use strict";

  function describe(form, name, value) {
    var field = form.elements[name];
    var type = field && field.type ? field.type : "";
    if (value instanceof File) {
      return value.name ? value.name + " (" + Math.ceil(value.size / 1024) + " KB, " + (value.type || "unknown type") + ")" : "(no file chosen)";
    }
    if (type === "password") {
      return value ? "•".repeat(value.length) + "  (" + value.length + " characters, hidden)" : "(empty)";
    }
    return value === "" ? "(empty)" : value;
  }

  function render(form) {
    var log = form.nextElementSibling;
    if (!log || !log.classList.contains("submit-log")) {
      log = document.createElement("div");
      log.className = "submit-log";
      log.setAttribute("role", "status");
      log.setAttribute("aria-live", "polite");
      form.insertAdjacentElement("afterend", log);
    }
    var data = new FormData(form);
    var heading = document.createElement("h3");
    heading.textContent = "Submitted data (" + (form.method || "get").toUpperCase() + ") — not sent anywhere";
    var list = document.createElement("dl");
    var count = 0;
    data.forEach(function (value, name) {
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = name;
      dd.textContent = describe(form, name, value);
      list.append(dt, dd);
      count++;
    });
    if (!count) {
      var p = document.createElement("p");
      p.textContent = "No named fields were submitted.";
      list.append(p);
    }
    log.replaceChildren(heading, list);
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form.hasAttribute("data-demo")) return;
    event.preventDefault();
    render(form);
  });

  document.addEventListener("reset", function (event) {
    var form = event.target;
    if (!form.hasAttribute("data-demo")) return;
    var log = form.nextElementSibling;
    if (log && log.classList.contains("submit-log")) {
      log.replaceChildren();
      var p = document.createElement("p");
      p.textContent = "Form reset — every field is back to its default value.";
      log.append(p);
    }
  });
})();
