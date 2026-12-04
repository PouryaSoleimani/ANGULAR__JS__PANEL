angular.module("app").service("ModalService", function () {
  this.open = function (modalID) {
    const m = document.querySelector(`.modal__wrapper#${modalID}`);
    console.log({ m });
  };
});
