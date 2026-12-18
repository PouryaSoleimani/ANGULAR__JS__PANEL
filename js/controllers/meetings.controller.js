(function () {
  'use strict'
  var controllerId = 'MeetingsController';

  angular.module('app').controller(controllerId, [
    "$scope", "$timeout",
    function ($scope, $timeout) {
      $scope.vm = {
        loading: true,
      }

      $scope.init = function () {
        console.log('INIT MEETINGS CONTROLLER');
        $timeout(function () {
          $scope.vm.loading = false;
          console.log('LOADING COMPLETED')
        }, 1000)
      }

      $scope.init()
    }
  ])
})()