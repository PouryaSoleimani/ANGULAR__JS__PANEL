angular.module("app").component("loginModal", {
  templateUrl: "/directives/modals/login__modal/loginModal.html",

  controller: function (ModalService, $scope, $timeout, userInfos) {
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
        $scope.formObject.phoneNumber.trim() == "09375008682" &&
        $scope.formObject.password.trim() == "Pourya";

      if (!isUserExist) {
        $scope.vm.isShowFormError = true;
      } else {
        $scope.vm.isShowFormError = false;
        $scope.formObject = {
          phoneNumber: "",
          password: "",
        };
        LoginForm.$setPristine();
        LoginForm.$setUntouched();
        userInfos.isUserLoggedIn = true;
        localStorage.setItem("isUserLoggedIn", JSON.stringify(true));

        $timeout(function () {
          $ctrl.closeModal();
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
