const DROPDOWN_OPEN_CLASS = "is-open";
const OPTION_ACTIVE_CLASS = "is-active";

function closeDropdown(dropdown) {
  const toggle = dropdown.querySelector(".header-dropdown__toggle");

  dropdown.classList.remove(DROPDOWN_OPEN_CLASS);
  toggle?.setAttribute("aria-expanded", "false");
}

function closeAllDropdowns(exceptDropdown = null) {
  document.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
    if (dropdown !== exceptDropdown) {
      closeDropdown(dropdown);
    }
  });
}

function toggleDropdown(dropdown) {
  const toggle = dropdown.querySelector(".header-dropdown__toggle");
  const isOpen = dropdown.classList.contains(DROPDOWN_OPEN_CLASS);

  closeAllDropdowns(dropdown);
  dropdown.classList.toggle(DROPDOWN_OPEN_CLASS, !isOpen);
  toggle?.setAttribute("aria-expanded", String(!isOpen));
}

function updateDropdownValue(dropdown, option) {
  const label = dropdown.querySelector("[data-dropdown-label]");
  const options = dropdown.querySelectorAll("[data-dropdown-option]");

  options.forEach((item) => item.classList.remove(OPTION_ACTIVE_CLASS));
  option.classList.add(OPTION_ACTIVE_CLASS);

  if (label) {
    label.textContent = option.textContent.trim();
  }
}

export function initHeaderDropdowns() {
  const dropdowns = document.querySelectorAll("[data-dropdown]");

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".header-dropdown__toggle");

    toggle?.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleDropdown(dropdown);
    });

    dropdown.addEventListener("click", (event) => {
      const option = event.target.closest("[data-dropdown-option]");

      if (!option) {
        return;
      }

      updateDropdownValue(dropdown, option);
      closeDropdown(dropdown);
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-dropdown]")) {
      closeAllDropdowns();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllDropdowns();
    }
  });
}
