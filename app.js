const body = document.body;
const openFiltersButton = document.getElementById("openFilters");
const closeFiltersButton = document.getElementById("closeFilters");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawer = document.getElementById("mobileDrawer");
const resetFiltersButton = document.getElementById("resetFilters");
const chips = document.querySelectorAll(".chip");

function openDrawer() {
  body.classList.add("drawer-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  body.classList.remove("drawer-open");
  drawer.setAttribute("aria-hidden", "true");
}

openFiltersButton?.addEventListener("click", openDrawer);
closeFiltersButton?.addEventListener("click", closeDrawer);
drawerOverlay?.addEventListener("click", closeDrawer);

resetFiltersButton?.addEventListener("click", () => {
  const form = drawer.querySelector("form");
  form?.reset();
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("chip-active"));
    chip.classList.add("chip-active");
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});
