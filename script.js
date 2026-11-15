// Each character is independently focusable, so the hover effect
// can also be explored with a keyboard.
document.querySelectorAll(".emboss-text span").forEach((character) => {
  character.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      character.classList.toggle("keyboard-active");
    }
  });
  character.addEventListener("blur", () => {
    character.classList.remove("keyboard-active");
  });
});
