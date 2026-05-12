const filtersCard = document.querySelector(".filters-card");
const filterToggle = document.querySelector(".filter-toggle");
const categoryChips = document.querySelectorAll(".category-chip");
const saveButtons = document.querySelectorAll(".icon-button");
const searchForm = document.querySelector(".filter-fields");

if (filtersCard && filterToggle) {
  filterToggle.addEventListener("click", () => {
    const isOpen = filtersCard.classList.toggle("is-open");
    filterToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

categoryChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    categoryChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
  });
});

saveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isSaved = button.classList.toggle("is-saved");
    button.textContent = isSaved ? "Saved" : "Save";
  });
});

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#inventory")?.scrollIntoView({ behavior: "smooth" });
  });
}
