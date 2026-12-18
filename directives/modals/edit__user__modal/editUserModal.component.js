angular.module("app").component("editUserModal", {
  templateUrl: "/directives/modals/edit__user__modal/editUserModal.html",

  bindings: {
    onSubmitSuccess: "&",
  },

  controller: ["ModalService", "UsersService", "selectedUser", "UsersGlobal",
    function (ModalService, UsersService, selectedUser, UsersGlobal) {
      var $ctrl = this;

      $ctrl.vm = {
        showPassword: false,
      };

      $ctrl.formObject = {
        username: selectedUser.username,
        password: selectedUser.password,
      };

      $ctrl.$onInit = function () {
        console.log('on init')
        console.log('IN MODAL', { selectedUser })
        $ctrl.selectedUser = selectedUser;
      }

      $ctrl.closeModal = function () {
        ModalService.close("edit__user__modal");
      };

      $ctrl.passwordShowToggler = function () {
        $ctrl.vm.showPassword = !$ctrl.vm.showPassword;
        if ($ctrl.vm.showPassword) {
          document.getElementById("password_input__edit").type = "text";
        } else {
          document.getElementById("password_input__edit").type = "password";
        }
      };

      $ctrl.editUser = async function () {
        const result = await UsersService.editUser($ctrl.selectedUser);
        return result;
      };

      $ctrl.editUserSubmit = async function () {
        try {
          const result = await $ctrl.editUser();
          if (result) {
            $ctrl.closeModal();
            console.log("EDIT USER SUBMIT", result);
            const newUsers = await UsersService.getAllUsers();
            console.log("new users after edit =>", newUsers);
            UsersGlobal.setUsers(newUsers);
          }
        } catch (error) {
          console.error("ADD USER ERROR:", error);
        }
      };
    },]
});
