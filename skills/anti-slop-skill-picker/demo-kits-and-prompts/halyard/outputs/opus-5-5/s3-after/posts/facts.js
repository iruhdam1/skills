// Single source of copy for every size. Every value traces to ../facts.md.
window.FACTS = {
  eyebrow:   "Partial refunds · 12 September 2026",
  headPre:   "Partial refunds, settled in ",
  headAccent:"82 ms",
  headPost:  ".",
  numValue:  "82",
  numUnit:   "ms",
  line:      "Refund one line, not the whole invoice.",
  event:     "refund.settled",
  ms:        "82 ms",
  median:    "Median, API call to refund.settled.",
  source:    "Halyard product data, 30 Sep 2026.",
  cta:       "Read the docs",
  url:       "docs.halyard.dev/refunds"
};
// median sentence with the event name set in Departure Mono (brand: event names are mono)
FACTS.medianHTML = FACTS.median.replace(FACTS.event, '<span class="mono">' + FACTS.event + '</span>');
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-f]").forEach(el => { el.textContent = FACTS[el.dataset.f]; });
  document.querySelectorAll("[data-fh]").forEach(el => { el.innerHTML = FACTS[el.dataset.fh]; });
});
