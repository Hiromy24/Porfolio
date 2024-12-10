document.addEventListener("DOMContentLoaded", () => {
    // Seleccionar los elementos del menú y los paneles
    const navItems = document.querySelectorAll("nav ul li");
    const panels = document.querySelectorAll(".panels .panel");
  
  // Agregar evento de clic a los ítems del menú
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetPanelClass = item.getAttribute("data-target");

      // Quitar clase 'active' de todos los ítems del menú y los paneles
      navItems.forEach((nav) => nav.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      // Agregar clase 'active' al ítem y panel seleccionados
      item.classList.add("active");
      const targetPanel = document.querySelector(`.${targetPanelClass}`);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
      });
    });
  });
  