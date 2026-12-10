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

      $scope.getUsers = async function () {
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

      $scope.init = function () {
        $scope.getUsers();
        $timeout(() => {
          $scope.vm.loading = false;
        }, 1000);
      };

      $scope.init();

      $scope.vm.showModal = function (modalID) {
        console.log("OPEN MODAL", modalID);
        ModalService.open(modalID);
      };
    },
  ]);
})();
