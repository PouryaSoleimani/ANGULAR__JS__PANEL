(function () {
  'use strict'
  var componentName = 'addMeetingModal';
  angular.module('app').component(componentName, {
    templateUrl: '/directives/modals/add__meeting__modal/addMeetingModal.html',

    bindings: {},

    controller: ["ModalService", function (ModalService) {
      var $ctrl = this;

      $ctrl.init = function () {
        console.log('ADD MEETING MODAL')
      }

      $ctrl.closeModal = function () {
        ModalService.close("add__meeting__modal");
      };

      $ctrl.init()
    }]
  })
})()