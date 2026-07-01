const MENU_OPEN_CLASS = "is-open";
const BODY_LOCK_CLASS = "is-menu-open";

export function initBurgerMenu() {
  const burger = document.querySelector("[data-burger]");
  const menu = document.querySelector("[data-menu]");

  if (!burger || !menu) {
    return;
  }

  const closeMenu = () => {
    burger.classList.remove(MENU_OPEN_CLASS);
    menu.classList.remove(MENU_OPEN_CLASS);
    document.body.classList.remove(BODY_LOCK_CLASS);
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
  };

  const openMenu = () => {
    burger.classList.add(MENU_OPEN_CLASS);
    menu.classList.add(MENU_OPEN_CLASS);
    document.body.classList.add(BODY_LOCK_CLASS);
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Закрыть меню");
  };

  burger.addEventListener("click", () => {
    const isOpen = burger.classList.contains(MENU_OPEN_CLASS);
    isOpen ? closeMenu() : openMenu();
  });

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (link) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) {
      closeMenu();
    }
  });
}
