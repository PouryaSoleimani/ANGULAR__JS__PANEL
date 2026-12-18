(function () {
  'use strict'
  var controllerId = 'MeetingsController';

  angular.module('app').controller(controllerId, [
    "$scope", "$timeout", "ModalService",
    function ($scope, $timeout, ModalService) {
      $scope.vm = {
        loading: true,
      }

      $scope.vm.showModal = function (modalID) {
        console.log('meetings modal')
        ModalService.open(modalID)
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