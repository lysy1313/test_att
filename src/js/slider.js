const REVIEW_EXPANDED_CLASS = "is-expanded";
const REVIEW_TOGGLE_HIDDEN_CLASS = "is-hidden";
const RESIZE_DEBOUNCE_DELAY = 120;

const debounce = (callback, delay = RESIZE_DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), delay);
  };
};

export function initReviewsSlider() {
  const viewport = document.querySelector("[data-reviews-viewport]");
  const track = document.querySelector("[data-reviews-track]");
  const prevButton = document.querySelector("[data-slider-prev]");
  const nextButton = document.querySelector("[data-slider-next]");

  if (!viewport || !track || !prevButton || !nextButton) {
    return;
  }

  const cards = Array.from(track.querySelectorAll("[data-review-card]"));
  let activeIndex = 0;

  const getVisibleCount = () => (window.matchMedia("(max-width: 767px)").matches ? 1 : 2);

  const getGap = () => {
    const styles = window.getComputedStyle(track);
    return Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
  };

  const getStep = () => {
    const firstCard = cards[0];
    return firstCard ? firstCard.getBoundingClientRect().width + getGap() : 0;
  };

  const getMaxIndex = () => Math.max(cards.length - getVisibleCount(), 0);

  const updateSlider = () => {
    const maxIndex = getMaxIndex();
    activeIndex = Math.min(Math.max(activeIndex, 0), maxIndex);

    track.style.transform = `translateX(${-activeIndex * getStep()}px)`;
    prevButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === maxIndex;
  };

  const isTextOverflowing = (card, text) => {
    const wasExpanded = card.classList.contains(REVIEW_EXPANDED_CLASS);

    card.classList.remove(REVIEW_EXPANDED_CLASS);
    const isOverflowing = text.scrollHeight > text.clientHeight + 1;

    if (wasExpanded && isOverflowing) {
      card.classList.add(REVIEW_EXPANDED_CLASS);
    }

    return isOverflowing;
  };

  const updateReviewToggle = (card) => {
    const text = card.querySelector(".review-card__text");
    const button = card.querySelector("[data-review-toggle]");

    if (!text || !button) {
      return;
    }

    const shouldShowToggle = isTextOverflowing(card, text);

    button.classList.toggle(REVIEW_TOGGLE_HIDDEN_CLASS, !shouldShowToggle);
    button.hidden = !shouldShowToggle;

    if (!shouldShowToggle) {
      card.classList.remove(REVIEW_EXPANDED_CLASS);
      button.setAttribute("aria-expanded", "false");
      button.textContent = "далее...";
    }
  };

  const updateReviewToggles = () => {
    cards.forEach(updateReviewToggle);
    updateSlider();
  };

  const toggleReview = (button) => {
    if (button.hidden || button.classList.contains(REVIEW_TOGGLE_HIDDEN_CLASS)) {
      return;
    }

    const card = button.closest("[data-review-card]");

    if (!card) {
      return;
    }

    const isExpanded = card.classList.toggle(REVIEW_EXPANDED_CLASS);
    button.setAttribute("aria-expanded", String(isExpanded));
    button.textContent = isExpanded ? "свернуть" : "далее...";
    updateSlider();
  };

  prevButton.addEventListener("click", () => {
    activeIndex -= 1;
    updateSlider();
  });

  nextButton.addEventListener("click", () => {
    activeIndex += 1;
    updateSlider();
  });

  track.addEventListener("click", (event) => {
    const toggleButton = event.target.closest("[data-review-toggle]");

    if (toggleButton) {
      toggleReview(toggleButton);
    }
  });

  const handleResize = debounce(updateReviewToggles);
  window.addEventListener("resize", handleResize);

  if (document.fonts?.ready) {
    document.fonts.ready.then(updateReviewToggles);
  }

  updateReviewToggles();
}
