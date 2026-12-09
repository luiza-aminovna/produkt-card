export class Modal {
  constructor(modalId, buttonId, shouldCloseOnOverlay) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.getElementById("overlay");
    if (!this.modal || !this.overlay) {
      console.error("Модальное окно или элемент оверлея не найден!");
      return;
    }
    this.#initOpen(buttonId);
    this.#initClose(shouldCloseOnOverlay);
  }

  open() {
    this.modal.classList.add("modal-showed");
    this.overlay.classList.add("overlay-showed");
  }

  close() {
    this.modal.classList.remove("modal-showed");
    this.overlay.classList.remove("overlay-showed");
  }

  isOpen() {
    return this.modal.classList.contains("modal-showed");
  }

  #initOpen(buttonId) {
    const button = document.getElementById(buttonId);
    button.addEventListener("click", () => {
      this.open();
    });
  }

  #initClose(shouldCloseOnOverlay) {
    const closeButton = this.modal.querySelector("#modal-close-button");

    closeButton.addEventListener("click", () => {
      this.close();
    });

    if (shouldCloseOnOverlay) {
      this.overlay.addEventListener("click", () => {
        this.close();
      });
    }
  }
}
