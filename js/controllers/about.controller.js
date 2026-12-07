(function () {
  "use strict";
  angular.module("app").controller("AboutController", [
    "$scope",
    "$location",
    function ($scope, $location) {
      $scope.init = function () {
        console.log("ABOUT CONTROLLER");
      };
      $scope.init();
    },
  ]);
})();
