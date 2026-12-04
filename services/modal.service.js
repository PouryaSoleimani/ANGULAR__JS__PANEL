angular.module("app").service("ModalService", function () {
  this.open = function (modalID) {
    const m = document.querySelector(`.modal__wrapper#${modalID}`);
    if (m) {
      console.log({ m });
      m.classList.add("modal__open");
    }
  };

  this.close = function (modalID) {
    const m = document.querySelector(`.modal__wrapper#${modalID}`);
    if (m) {
      console.log({ m });
      m.classList.remove("modal__open");
    }
  };
});
