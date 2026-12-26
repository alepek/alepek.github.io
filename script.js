// Smooth scrolling is enabled only after load, so loading a URL that already
// carries a section's fragment jumps straight there instead of animating down
// from the top. The nav links still work without this, just without the easing.
addEventListener(
  "load",
  () => document.documentElement.classList.add("is-ready"),
  { once: true },
);
