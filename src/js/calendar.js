import flatpickr from "flatpickr";
import { Russian } from "flatpickr/dist/l10n/ru.js";

const DATE_PATTERN = /^\d{2}\.\d{2}\.\d{4}$/;
const DATE_FORMAT = "d.m.Y";
const INPUT_SELECTOR = "[data-calendar-input]";
const FIELD_SELECTOR = "[data-calendar-field]";
const TOGGLE_SELECTOR = "[data-calendar-toggle]";

function formatDateInput(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);

  return parts.join(".");
}

function isValidDateString(value) {
  if (!DATE_PATTERN.test(value)) {
    return false;
  }

  const [day, month, year] = value.split(".").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function setInputInvalid(input, message) {
  input.setCustomValidity(message);
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
}

function setInputValid(input) {
  input.setCustomValidity("");
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");
}

function validateDateInput(input) {
  if (!input.value || isValidDateString(input.value)) {
    setInputValid(input);
    return true;
  }

  setInputInvalid(input, "Введите дату в формате дд.мм.гггг");
  return false;
}

function updateRangeLimits(instances, input, dateString) {
  const fromInstance = instances.get("dateFrom");
  const toInstance = instances.get("dateTo");

  if (!fromInstance || !toInstance) {
    return;
  }

  if (input.name === "dateFrom") {
    toInstance.set("minDate", dateString || null);

    const [fromDate] = fromInstance.selectedDates;
    const [toDate] = toInstance.selectedDates;

    if (fromDate && toDate && toDate < fromDate) {
      toInstance.clear();
    }
  }

  if (input.name === "dateTo") {
    fromInstance.set("maxDate", dateString || null);
  }
}

function initCalendarInput(input, instances) {
  const field = input.closest(FIELD_SELECTOR);
  const toggle = field?.querySelector(TOGGLE_SELECTOR);

  const instance = flatpickr(input, {
    locale: Russian,
    dateFormat: DATE_FORMAT,
    allowInput: true,
    clickOpens: true,
    disableMobile: true,
    monthSelectorType: "static",
    prevArrow: "‹",
    nextArrow: "›",
    onOpen: () => {
      field?.classList.add("is-calendar-open");
      toggle?.setAttribute("aria-expanded", "true");
    },
    onClose: () => {
      field?.classList.remove("is-calendar-open");
      toggle?.setAttribute("aria-expanded", "false");
      validateDateInput(input);
    },
    onChange: (selectedDates) => {
      const [selectedDate] = selectedDates;

      setInputValid(input);
      updateRangeLimits(instances, input, selectedDate || null);
    },
  });

  instances.set(input.name, instance);

  toggle?.addEventListener("click", () => {
    input.focus({ preventScroll: true });
    instance.open();
  });

  input.addEventListener("input", () => {
    input.value = formatDateInput(input.value);
    setInputValid(input);
  });

  input.addEventListener("blur", () => {
    if (!validateDateInput(input)) {
      return;
    }

    if (input.value) {
      instance.setDate(input.value, false, DATE_FORMAT);
      updateRangeLimits(instances, input, instance.selectedDates[0] || null);
    }
  });
}

export function initCalendarInputs() {
  const inputs = document.querySelectorAll(INPUT_SELECTOR);

  if (!inputs.length) {
    return;
  }

  const instances = new Map();

  inputs.forEach((input) => initCalendarInput(input, instances));
}
