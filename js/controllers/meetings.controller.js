(function () {
  'use strict'
  var controllerId = 'MeetingsController';

  angular.module('app').controller(controllerId, [
    "$scope", "$timeout", "ModalService", "MeetingsService", "MeetingsGlobal",
    function ($scope, $timeout, ModalService, MeetingsService, MeetingsGlobal) {
      $scope.vm = {
        loading: true,
        MeetingsGlobal: MeetingsGlobal
      }

      $scope.vm.showModal = function (modalID) {
        console.log('meetings modal')
        ModalService.open(modalID)
      }

      $scope.getAllMeetings = async function () {
        MeetingsService.getAllMeetings();
      }

      $scope.insertNewMeeting = async function (object) {
        MeetingsService.insertNewMeeting(object)
      }

      $scope.init = function () {
        $scope.getAllMeetings();

        $timeout(function () {
          $scope.vm.loading = false;
        }, 1000)
      }

      $scope.init()
    }
  ])
})()