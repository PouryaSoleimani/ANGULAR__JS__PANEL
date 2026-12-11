(function () {
  "use strict";
  angular.module("app").controller("UsersController", [
    "$scope",
    "UsersService",
    "ModalService",
    "UsersGlobal",
    "selectedUser",
    function ($scope, UsersService, ModalService, UsersGlobal, selectedUser) {
      $scope.vm = {
        loading: true,
        users: UsersGlobal.getUsers(),
      };

      $scope.$watch(
        function () {
          return UsersGlobal.getUsers();
        },
        function (users) {
          $scope.vm.users = users || [];
        },
        true
      );


      $scope.vm.showModal = function (modalID, isEditMode, user) {
        ModalService.open(modalID);
        console.log('modal open')
        if (isEditMode) {
          selectedUser.id = user.id;
          selectedUser.username = user.username;
          selectedUser.password = user.password;
          console.log({ selectedUser, user })
        }
      };

      $scope.vm.getUsers = async function () {
        try {
          const users = await UsersService.getAllUsers();
          UsersGlobal.setUsers(users);
          return users;
        }
        catch (error) {
          console.error(error);
        }
        finally {
          $scope.vm.loading = false;
          if (!$scope.$$phase) {
            $scope.$apply();
          }
        }
      };

      $scope.vm.deleteUser = async function (user) {
        try {
          await UsersService.deleteUser(user.id);
          const newUsers = await UsersService.getAllUsers();
          UsersGlobal.setUsers(newUsers);
          return newUsers;
        } catch (error) {
          console.error("catched error:", error);
        } finally {
          $scope.vm.loading = false;
          if (!$scope.$$phase) {
            $scope.$apply();
          }
        }
      };

      $scope.init = function () {
        $scope.vm.getUsers();
      };

      $scope.init();
    },
  ]);
})();
