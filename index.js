function setupDropdown(btnId, menuId) {
  const btn = document.getElementById(btnId);
  const menu = document.getElementById(menuId);

  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    // Close all other dropdowns first
    document.querySelectorAll(".dropdown-menu").forEach((m) => {
      if (m !== menu) m.classList.remove("show");
    });

    menu.classList.toggle("show");
  });
}

setupDropdown("productsBtn", "productsMenu");
setupDropdown("solutionsBtn", "solutionsMenu");
setupDropdown("getAppBtn", "getAppMenu");

// Close if clicking outside
document.addEventListener("click", () => {
  document.querySelectorAll(".dropdown-menu").forEach((m) => {
    m.classList.remove("show");
  });
});
