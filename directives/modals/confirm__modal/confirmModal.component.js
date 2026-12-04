angular.module("app").component("confirmModal", {
  templateUrl: "/directives/modals/confirm__modal/confirmModal.html",

  controller: function (ModalService, userInfos, $location) {
    var $ctrl = this;
    $ctrl.closeModal = function () {
      ModalService.close("confirm__modal");
    };
    $ctrl.logoutHandler = function () {
      userInfos.isUserLoggedIn = false;
      localStorage.removeItem("user_infos");
      $ctrl.closeModal();
      $location.path("/login");
    };
  },
});
