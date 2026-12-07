(function () {
  "use strict";
  angular.module("app").controller("UsersController", [
    "$scope",
    "UsersService",
    "supabaseClient",
    function ($scope, UsersService, supabaseClient) {
      console.log(supabaseClient);
      console.log("USERS CONTROLLER");
      UsersService.getAllUsers();
    },
  ]);
})();
