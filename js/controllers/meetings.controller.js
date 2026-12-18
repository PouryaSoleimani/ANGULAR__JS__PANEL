(function () {
  'use strict'
  var controllerId = 'MeetingsController';

  angular.module('app').controller(controllerId, [
    "$scope",
    function ($scope) {
      $scope.vm = {}

      $scope.init = function () {
        console.log('INIT MEETINGS CONTROLLER')
      }

      $scope.init()
    }
  ])
})()