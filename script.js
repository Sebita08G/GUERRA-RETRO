document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  const searchInput = document.getElementById("game-search");
  const cards = Array.from(document.querySelectorAll(".game-card"));
  const count = document.getElementById("visible-count");
  const emptyState = document.getElementById("no-results");

  if (year) year.textContent = new Date().getFullYear();

  const updateLibrary = () => {
    const query = (searchInput?.value || "").trim().toLocaleLowerCase("es");
    let visible = 0;

    cards.forEach((card) => {
      const searchableText = [
        card.dataset.search || "",
        card.querySelector("h3")?.textContent || "",
        card.querySelector(".description")?.textContent || ""
      ].join(" ").toLocaleLowerCase("es");

      const matches = searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    if (count) count.textContent = String(visible).padStart(2, "0");
    if (emptyState) emptyState.hidden = visible !== 0;
  };

  if (searchInput) {
    searchInput.addEventListener("input", updateLibrary);
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        searchInput.value = "";
        updateLibrary();
        searchInput.blur();
      }
    });
  }

  updateLibrary();
});
