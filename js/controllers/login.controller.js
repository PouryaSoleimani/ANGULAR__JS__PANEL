(function () {
  "use strict";
  angular.module("app").controller("LoginController", [
    "$scope",
    "$location",
    function ($scope, $location) {
      $scope.init = function () {
        console.log("LOGIN PAGE INIT");
      };
      $scope.init();
    },
  ]);
})();
