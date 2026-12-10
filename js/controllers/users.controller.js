(function () {
  "use strict";
  angular.module("app").controller("UsersController", [
    "$scope",
    "UsersService",
    "supabaseClient",
    "ModalService",
    function ($scope, UsersService, supabaseClient, ModalService) {
      console.log(supabaseClient);
      console.log("USERS CONTROLLER");

      $scope.vm = {
        users: [],
        text: "TSTS",
      };

      $scope.getUsers = async function () {
        $scope.vm.users = await UsersService.getAllUsers();
        console.log("users =>", $scope.vm.users);
      };

      $scope.init = function () {
        $scope.getUsers();
      };

      $scope.init();

      $scope.vm.showModal = function (modalID) {
        console.log("OPEN MODAL", modalID);
        ModalService.open(modalID);
      };
    },
  ]);
})();
