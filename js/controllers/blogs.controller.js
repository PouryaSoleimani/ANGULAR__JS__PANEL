(function () {
  "use strict";
  angular.module("app").controller("BlogsController", [
    "$scope",
    "$location",
    function ($scope, $location) {
      $scope.vm = {};

      $scope.init = function () {
        console.log("BLOGS PAGE INIT");
      };
      $scope.init();
    },
  ]);
})();
