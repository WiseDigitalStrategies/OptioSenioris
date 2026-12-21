// "Read more" toggles for long text, such as the testimonial on the About page.
// Without JavaScript the full text simply shows and the button stays hidden.
document.querySelectorAll("[data-read-more]").forEach((button) => {
  const more = document.getElementById(button.dataset.readMore);
  if (!more) return;
  const set = (open) => {
    more.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Read less" : "Read more";
  };
  button.setAttribute("aria-controls", more.id);
  button.hidden = false;
  set(false);
  button.addEventListener("click", () => {
    const opening = more.hidden;
    set(opening);
    if (!opening) button.closest("blockquote, section")?.scrollIntoView({ block: "nearest" });
  });
});
