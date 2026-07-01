export function initScheduleForm() {
  const form = document.querySelector("[data-schedule-form]");
  const message = document.querySelector("[data-form-message]");

  if (!form || !message) return;

  const showError = (text) => {
    message.hidden = false;
    message.textContent = text;
    message.style.color = "red";
  };

  const showSuccess = (text) => {
    message.hidden = false;
    message.textContent = text;
    message.style.color = "green";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const dateFrom = formData.get("dateFrom");
    const dateTo = formData.get("dateTo");
    const adults = Number(formData.get("adults"));
    const children = Number(formData.get("children"));

    if (!dateFrom || !dateTo) {
      return showError("Выберите обе даты (с и по).");
    }

    const from = new Date(dateFrom);
    const to = new Date(dateTo);

    if (from > to) {
      return showError("Дата 'с' не может быть больше даты 'по'.");
    }

    if (!adults || adults < 1) {
      return showError("Минимум должен быть 1 взрослый.");
    }

    if (children < 0) {
      return showError("Количество детей не может быть отрицательным.");
    }

    showSuccess(
      `Поиск выполнен: ${dateFrom} → ${dateTo}, взрослых — ${adults}, детей — ${children}.`,
    );
  });
}
