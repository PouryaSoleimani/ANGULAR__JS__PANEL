(function () {
  "use strict"
  angular.module('app').controller('HomeController', [
    '$scope', '$location', 'supabaseClient', '$routeParams',
    function ($scope, $location, supabaseClient, routeParams) {
      $scope.vm = {}

      $scope.init = function () {
        console.log('HOME CONTROLLER INIT')
      }

      $scope.init()
    }
  ])
})()

