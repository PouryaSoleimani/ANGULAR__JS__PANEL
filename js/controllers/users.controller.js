(function () {
  "use strict";
  angular.module("app").controller("UsersController", [
    "$scope",
    "UsersService",
    "supabaseClient",
    function ($scope, UsersService, supabaseClient) {
      console.log(supabaseClient);
      console.log("USERS CONTROLLER");

      $scope.vm = {
        users: [],
      };

      $scope.getUsers = async function getUsers() {
        $scope.vm.users = await UsersService.getAllUsers();
        console.log("users =>", $scope.vm.users);
      };

      $scope.init = function () {
        $scope.getUsers();
      };

      $scope.init();
    },
  ]);
})();
