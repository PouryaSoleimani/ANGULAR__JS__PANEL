(function () {
  "use strict";
  angular.module("app").controller("LoginController", [
    "$scope",
    "$location",
    "ModalService",
    "userInfos",
    function ($scope, $location, ModalService, userInfos) {
      $scope.vm = {
        showPassword: false,
        isShowFormError: false,
      };

      $scope.init = function () {
        console.log("LOGIN PAGE INIT");
      };

      $scope.closeModal = function () {
        ModalService.close("login__modal");
      };

      $scope.submitHandler = function (LoginForm) {
        const isUserExist =
          $scope.formObject.username.trim().toLowerCase().includes("pourya") &&
          $scope.formObject.password.trim().toLowerCase().includes("pourya");

        if (!isUserExist) {
          $scope.vm.isShowFormError = true;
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
          $scope.closeModal();
          $location.path("/home");
        }
      };

      $scope.passwordShowToggler = function () {
        $scope.vm.showPassword = !$scope.vm.showPassword;
        if ($scope.vm.showPassword) {
          document.getElementById("password_input__page").type = "text";
        } else {
          document.getElementById("password_input__page").type = "password";
        }
      };

      $scope.init();
    },
  ]);
})();
