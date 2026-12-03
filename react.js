document.querySelector(".contact-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const button = this.querySelector(".send-button");
  button.textContent = "Poslato";
  setTimeout(() => { button.textContent = "Pošalji"; }, 1800);
});

let backgroundBlurFrame = null;

function updateBackgroundBlur() {
  if (backgroundBlurFrame !== null) {
    return;
  }

  backgroundBlurFrame = window.requestAnimationFrame(() => {
    const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollRange > 0
      ? Math.min(Math.max(window.scrollY / scrollRange, 0), 1)
      : 0;
    const amount = progress * 8;
    document.documentElement.style.setProperty("--scroll-blur", amount + "px");
    backgroundBlurFrame = null;
  });
}

window.addEventListener("scroll", updateBackgroundBlur, { passive: true });
updateBackgroundBlur();