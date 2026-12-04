angular.module("app").component("loginModal", {
  templateUrl: "/directives/modals/login__modal/loginModal.html",

  controller: function (ModalService, $scope, userInfos) {
    var $ctrl = this;
    $scope.vm = {
      showPassword: false,
      isShowFormError: false,
    };

    $ctrl.closeModal = function () {
      ModalService.close("login__modal");
    };

    $ctrl.submitHandler = function (LoginForm) {
      console.log({ form: $scope.formObject, LoginForm });
      const isUserExist =
        $scope.formObject.username.trim().toLowerCase().includes("pourya") &&
        $scope.formObject.password.trim().toLowerCase().includes("pourya");

      if (!isUserExist) {
        $scope.vm.isShowFormError = true;
        console.log({ form2: $scope.formObject });
      } else {
        $scope.vm.isShowFormError = false;
        LoginForm.$setPristine();
        LoginForm.$setUntouched();
        userInfos.isUserLoggedIn = true;
        userInfos.username = $scope.formObject.username;
        localStorage.setItem("user_infos", JSON.stringify(userInfos));
        $scope.formObject = {
          username: "",
          password: "",
        };
        $ctrl.closeModal();
      }
    };

    $ctrl.passwordShowToggler = function () {
      $scope.vm.showPassword = !$scope.vm.showPassword;
      if ($scope.vm.showPassword) {
        document.getElementById("password_input").type = "text";
      } else {
        document.getElementById("password_input").type = "password";
      }
    };
  },
});
