// Local fallback icons keep the UI usable when the remote Iconsax CDN is slow or blocked.
const fuzzyIconFallbacks = {
  "basket-2": '<svg viewBox="0 0 24 24" fill="none"><path d="M7.5 8.5V7.2A4.5 4.5 0 0 1 12 2.8a4.5 4.5 0 0 1 4.5 4.4v1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 8.5h11.4c1.8 0 2.8 1 2.6 2.8l-.7 6.1c-.2 2-1 3.1-3.7 3.1H8.1c-2.7 0-3.5-1.1-3.7-3.1l-.7-6.1c-.2-1.8.8-2.8 2.6-2.8Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 12.5h.01M15 12.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  "menu-hamburger": '<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  "bell-2": '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21a2.6 2.6 0 0 0 2.4-1.6H9.6A2.6 2.6 0 0 0 12 21Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.2 9.7a6.2 6.2 0 1 0-12.4 0c0 6-2 6.2-2 7.4 0 .7.6 1.2 1.4 1.2h13.6c.8 0 1.4-.5 1.4-1.2 0-1.2-2-1.4-2-7.4Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  "search-normal-2": '<svg viewBox="0 0 24 24" fill="none"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  "media-sliders-3": '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M5 17h14M8 4v6M16 14v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM16 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" stroke-width="1.7"/></svg>',
  "arrow-right": '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  "arrow-left": '<svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  "user-1": '<svg viewBox="0 0 24 24" fill="none"><path d="M12 12a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM4.5 20.5c.8-3.6 3.6-5.5 7.5-5.5s6.7 1.9 7.5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5h16v11H4v-11Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m5 7 7 6 7-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 9.5a5 5 0 1 1-1.8 3.8L21 5v4h-3V6h-3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 14.5h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none"><path d="M8.3 4.5 10 8.4 8.5 10a11 11 0 0 0 5.5 5.5l1.6-1.5 3.9 1.7c.5.2.8.8.6 1.3-.5 1.8-1.8 3.2-3.8 3.2C9.4 20.2 3.8 14.6 3.8 7.7c0-2 1.4-3.3 3.2-3.8.5-.2 1.1.1 1.3.6Z" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

document.addEventListener("DOMContentLoaded", () => {
  init_iconsax();
});

function init_iconsax() {
  document.querySelectorAll(".iconsax").forEach((iconsax) => {
    const iconName = (iconsax.getAttribute("data-icon") || "").toLowerCase().trim();
    const fallback = fuzzyIconFallbacks[iconName];

    if (fallback) {
      iconsax.innerHTML = fallback;
      return;
    }

    fetch("https://glenthemes.github.io/iconsax/icons/" + iconName + ".svg")
      .then((response) => response.text())
      .then((svg) => {
        iconsax.innerHTML = svg;
        if (iconsax.querySelectorAll("[http-equiv='Content-Security-Policy']").length) {
          iconsax.innerHTML = "";
        }
      })
      .catch(() => {
        iconsax.innerHTML = "";
      });
  });
}
