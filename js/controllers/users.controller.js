(function () {
  "use strict";
  angular.module("app").controller("UsersController", [
    "$scope",
    "UsersService",
    "supabaseClient",
    "ModalService",
    "UsersGlobal",
    "$timeout",
    function ($scope, UsersService, supabaseClient, ModalService, UsersGlobal, $timeout) {
      console.log(supabaseClient);

      $scope.vm = {
        loading: true,
        users: UsersGlobal.getUsers(),
      };

      $scope.vm.showModal = function (modalID) {
        console.log("OPEN MODAL", modalID);
        ModalService.open(modalID);
      };

      $scope.vm.getUsers = async function () {
        try {
          const users = await UsersService.getAllUsers();
          $scope.$applyAsync(() => {
            $scope.vm.users = users;
          });
        } catch (error) {
          console.error(error);
        }

        console.log("UsersGlobal =>", $scope.vm.users);
      };

      $scope.vm.deleteUser = function (user) {
        console.log({ user });
      };

      $scope.init = function () {
        $scope.vm.getUsers();
        $timeout(() => {
          $scope.vm.loading = false;
        }, 1000);
      };

      $scope.init();
    },
  ]);
})();
