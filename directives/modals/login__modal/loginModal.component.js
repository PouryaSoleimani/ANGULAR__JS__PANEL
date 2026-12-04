angular.module("app").component("loginModal", {
  templateUrl: "/directives/modals/login__modal/loginModal.html",

  controller: function (ModalService, $scope, $timeout, userInfos, $location) {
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
        $scope.formObject.password.trim().toLowerCase().includes("Pourya");

      if (!isUserExist) {
        $scope.vm.isShowFormError = true;
        console.log({ form2: $scope.formObject });
      } else {
        $scope.vm.isShowFormError = false;
        $scope.formObject = {
          username: "",
          password: "",
        };
        LoginForm.$setPristine();
        LoginForm.$setUntouched();
        userInfos.isUserLoggedIn = true;
        userInfos.username = $scope.formObject.username;
        userInfos.password = $scope.formObject.password;
        localStorage.setItem("isUserLoggedIn", JSON.stringify(true));
        console.log({ userInfos });
        $timeout(function () {
          $ctrl.closeModal();
          $location.refresh();
        }, 500);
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
