(function () {
  'use strict'
  var componentName = 'addMeetingModal';
  angular.module('app').component(componentName, {
    templateUrl: '/directives/modals/add__meeting__modal/addMeetingModal.html',

    bindings: {},

    controller: ["ModalService", 'ToastService', function (ModalService, ToastService) {
      var $ctrl = this;

      $ctrl.meetingFormObject = {
        title: '',
        timeHour: 12
      }

      $ctrl.closeModal = function () {
        ModalService.close("add__meeting__modal");
      };

      $ctrl.addMeetingSubmitHandler = function () {
        console.log($ctrl.meetingFormObject)
        $ctrl.closeModal()
        ToastService.showToast()
        $timeout(function () {
          $ctrl.meetingFormObject = {
            title: '',
            timeHour: 12
          }
        }, 200)
      }


      $ctrl.init = function () {
        console.log('ADD MEETING MODAL')
      }


      $ctrl.init()
    }]
  })
})()