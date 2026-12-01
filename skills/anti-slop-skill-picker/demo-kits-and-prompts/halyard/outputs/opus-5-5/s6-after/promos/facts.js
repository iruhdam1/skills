// One facts list for every piece. Strings copied from ../facts.md. Edit here only.
window.FACTS = {
  label: "Webinar",
  title: "Refunds without the spreadsheet",
  accentWord: "without",
  date: "Thursday 10 December 2026",
  time: "5pm to 5:45pm GMT",
  where: "Online (Zoom)",
  speakers: [
    { name: "Priya Raman", role: "Head of Developer Relations", org: "Halyard" },
    { name: "Dana Okoye", role: "staff engineer", org: "Northwind Labs" }
  ],
  signupLabel: "Sign up",
  link: "halyard.dev/webinar"
};
(function () {
  const F = window.FACTS;
  const fill = () => {
    document.querySelectorAll("[data-fact]").forEach(el => {
      const path = el.dataset.fact.split(".");
      let v = F; for (const p of path) v = v[p];
      el.textContent = v;
    });
    document.querySelectorAll("[data-title]").forEach(el => {
      const [a, b] = F.title.split(F.accentWord);
      el.innerHTML = "";
      el.append(a);
      const s = document.createElement("span"); s.className = "accent"; s.textContent = F.accentWord;
      el.append(s, b);
      if (el.textContent !== F.title) throw new Error("title mismatch");
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();
