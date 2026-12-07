(function () {
  "use strict";
  angular.module("app").controller("HomeController", [
    "$scope",
    "$location",
    "$routeParams",
    function ($scope, $location, routeParams) {
      $scope.vm = {};

      $scope.init = function () {
        console.log("HOME CONTROLLER INIT");
      };

      $scope.init();
    },
  ]);
})();
