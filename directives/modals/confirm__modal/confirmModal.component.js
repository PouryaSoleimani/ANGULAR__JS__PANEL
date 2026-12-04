angular.module("app").component("confirmModal", {
  templateUrl: "/directives/modals/confirm__modal/confirmModal.html",

  controller: function (ModalService) {
    var $ctrl = this;
    $ctrl.closeModal = function () {
      ModalService.close("confirm__modal");
    };
  },
});
