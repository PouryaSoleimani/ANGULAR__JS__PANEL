(function () {
  'use strict'
  var componentName = 'addMeetingModal';
  angular.module('app').component(componentName, {
    templateUrl: '/directives/modals/add__meeting__modal/addMeetingModal.html',

    bindings: {},

    controller: ["ModalService", 'ToastService', "$timeout", function (ModalService, ToastService, $timeout) {
      var $ctrl = this;

      $ctrl.meetingFormObject = {
        meetingTitle: '',
        timeHour: 12
      }

      $ctrl.closeModal = function () {
        ModalService.close("add__meeting__modal");
      };

      $ctrl.addMeetingSubmitHandler = function (addMeetingForm) {
        console.log($ctrl.meetingFormObject)
        $ctrl.closeModal();
        console.log('add meeting form', addMeetingForm)
        ToastService.showToast('جلسه شما در لیست جلسات ثبت گردید.');
        $ctrl.meetingFormObject = {
          meetingTitle: '',
          timeHour: 12
        };
        addMeetingForm.$setPristine();
        addMeetingForm.$setUntouched();
        angular.forEach(addMeetingForm, function (field) {
          if (field && field.$setPristine) {
            field.$setPristine();
            field.$setUntouched();
          }
        });

      }

      $ctrl.init = function () {
        console.log('ADD MEETING MODAL')
      }


      $ctrl.init()
    }]
  })
})()