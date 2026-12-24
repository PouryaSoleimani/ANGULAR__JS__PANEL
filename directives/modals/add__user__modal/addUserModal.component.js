angular.module("app").component("addUserModal", {
  templateUrl: "/directives/modals/add__user__modal/addUserModal.html",

  bindings: {
    onSubmitSuccess: "&",
  },

  controller: function (ModalService, UsersService, UsersGlobal) {
    var $ctrl = this;

    $ctrl.vm = {
      showPassword: false,
    };

    $ctrl.formObject = {
      username: "", 
      password: "",
    };

    $ctrl.closeModal = function () {
      ModalService.close("add__user__modal");
    };

    $ctrl.passwordShowToggler = function () {
      $ctrl.vm.showPassword = !$ctrl.vm.showPassword;
      if ($ctrl.vm.showPassword) {
        document.getElementById("password_input__add").type = "text";
      } else {
        document.getElementById("password_input__add").type = "password";
      }
    };

    $ctrl.insertUser = async function () {
      const result = await UsersService.insertUser($ctrl.formObject);
      return result;
    };

    $ctrl.addUserSubmit = async function () {
      try {
        const result = await $ctrl.insertUser();
        if (result) {
          $ctrl.closeModal();
          console.log("ADD USER SUBMIT", result);
          const newUsers = await UsersService.getAllUsers();
          console.log("new users =>", newUsers);
          UsersGlobal.setUsers(newUsers);
        }
      } catch (error) {
        console.error("ADD USER ERROR:", error);
      }
    };
  },
});
0 