angular.module("app").component("headerComponent", {
  templateUrl: "/directives/header/header.html",
  controller: function (ModalService) {
    var $ctrl = this;
    $ctrl.showModal = function () {
      ModalService.open("login__modal");
    };
  },
});
