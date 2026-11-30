// ==UserScript==
// @name         Hide Header for Screenreader
// @namespace    http://tampermonkey.net/
// @version      1.5
// @description  Hide elements on Quantic pages
// @author       Neil Hendren
// @updateURL    https://raw.githubusercontent.com/NeilTheSeal/quantic_ai_monorepo/refs/heads/main/browser_extensions/tampermonkey/hide_header_for_screenreader.js
// @downloadURL  https://raw.githubusercontent.com/NeilTheSeal/quantic_ai_monorepo/refs/heads/main/browser_extensions/tampermonkey/hide_header_for_screenreader.js
// @match        https://app.quantic.edu/course/*/chapter/*
// @match        https://*.quantic.edu/course/*/chapter/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  console.log("Now hiding header...");

  // Example using MutationObserver to account for dynamic SPA rendering:
  const observer = new MutationObserver((mutations, obs) => {
    const header = document.querySelector(".app-header"); // Adjust selector to target exact header
    if (header) {
      header.style.display = "none";
      document.addEventListener("keydown", (e) => {
        // Show header again when pressing ctrl+shift+s
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "s") {
          header.style.display = "";
        }
      });
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
