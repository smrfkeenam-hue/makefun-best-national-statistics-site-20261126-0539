// NusaStat boot — render the current hash route, re-render on change,
// and redraw charts when the window is resized.
window.addEventListener("hashchange", render);
window.addEventListener("resize", function () {
  if (window.__nusaResizeTimer) clearTimeout(window.__nusaResizeTimer);
  window.__nusaResizeTimer = setTimeout(drawCharts, 150);
});
render();
