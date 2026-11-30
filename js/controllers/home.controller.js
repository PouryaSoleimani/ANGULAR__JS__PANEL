(function () {
  "use strict"
  angular.module('app').controller('HomeController', [
    '$scope', '$location', 'supabaseClient',
    function ($scope, $location, supabaseClient) {
      $scope.vm = {}

      $scope.init = function () {
        console.log('HOME CONTROLLER INIT')
      }

      $scope.init()
    }
  ])
})()