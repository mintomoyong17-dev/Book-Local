const menuButton = document.querySelector(".menu-button");
const primaryNav = document.querySelector(".primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    primaryNav.classList.toggle("open", !open);
  });
}

document.querySelectorAll(".nav-menu button").forEach((button) => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".nav-menu button").forEach((otherButton) => {
      if (otherButton !== button) {
        otherButton.setAttribute("aria-expanded", "false");
        otherButton.nextElementSibling.classList.remove("open");
      }
    });
    button.setAttribute("aria-expanded", String(!open));
    button.nextElementSibling.classList.toggle("open", !open);
  });
});

document.addEventListener("click", (event) => {
  document.querySelectorAll(".nav-menu").forEach((menu) => {
    if (!menu.contains(event.target)) {
      const button = menu.querySelector("button");
      const dropdown = menu.querySelector(".nav-dropdown");
      button?.setAttribute("aria-expanded", "false");
      dropdown?.classList.remove("open");
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  document.querySelectorAll(".nav-menu button").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
    button.nextElementSibling.classList.remove("open");
  });

  if (primaryNav?.classList.contains("open")) {
    menuButton?.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
    menuButton?.focus();
  }
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
  });
});
