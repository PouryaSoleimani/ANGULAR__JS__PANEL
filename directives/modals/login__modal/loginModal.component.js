angular.module("app").component("loginModal", {
  templateUrl: "/directives/modals/login__modal/loginModal.html",

  controller: function (ModalService) {
    var $ctrl = this;
    $ctrl.closeModal = function () {
      ModalService.close("login__modal");
    };
  },
});
