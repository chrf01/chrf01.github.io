// Marks the section being read in the side panel's table of contents.
window.addEventListener("DOMContentLoaded", () => {
  const items = [...document.querySelectorAll("#side-pane #TableOfContents a")]
    .map(link => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
    .filter(item => item.heading);
  if (!items.length) return;

  const update = () => {
    const page = document.scrollingElement;
    const atEnd = page.scrollTop > 0 && page.scrollTop + window.innerHeight >= page.scrollHeight - 2;
    const passed = items.filter(item => item.heading.getBoundingClientRect().top < 120);
    const current = atEnd ? items.at(-1) : passed.at(-1) || items[0];
    items.forEach(item => item.link.classList.toggle("active", item === current));
  };
  window.addEventListener("scroll", update, { passive: true, capture: true });
  window.addEventListener("resize", update);
  update();
});
