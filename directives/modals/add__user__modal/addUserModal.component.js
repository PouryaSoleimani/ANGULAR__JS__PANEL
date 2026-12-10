angular.module("app").component("addUserModal", {
  templateUrl: "/directives/modals/add__user__modal/addUserModal.html",

  controller: function (ModalService) {
    var $ctrl = this;

    console.log("ADD USER MODAL");

    $ctrl.formObject = {
      username: "",
      password: "",
    };

    $ctrl.closeModal = function () {
      ModalService.close("add__user__modal");
    };

    $ctrl.addUserSubmit = function () {
      console.log("ADD USER SUBMIT", $ctrl.formObject);
    };
  },
});
